import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  getDocs,
  getDoc,
  getDocFromServer,
  deleteDoc,
  doc,
  setDoc,
  updateDoc,
  serverTimestamp,
  query,
  limit,
} from 'firebase/firestore';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  AcademyClinic,
  AcademyCourse,
  AcademyMemberProfile,
  AcademySubscriptionConfig,
  AdminRole,
  AdminUserRecord,
  ArticleItem,
  GalleryItem,
  OrderStatus,
  ServiceItem,
} from '../types';
import { ARTICLES_DATA } from '../data/articlesData';
import { ALL_175_SERVICES } from '../data/servicesData';
import { DEFAULT_GALLERY_ITEMS } from '../data/galleryData';
import {
  ACADEMY_COURSES,
  ACADEMY_LIVE_CLINICS,
  DEFAULT_LMS_STATE,
  DEFAULT_SUBSCRIPTION_CONFIG,
} from '../data/academyData';

// Initialize Firebase App using provisioned firebase-applet-config.json
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const SUPER_ADMIN_EMAIL = 'sutansahlan20@gmail.com';
export const DATA_UPDATED_EVENT = 'sa-data-updated';

export function emitDataUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(DATA_UPDATED_EVENT));
  }
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Startup Firestore connection check
export async function testFirestoreConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

testFirestoreConnection();

function clampStr(val: string | undefined, maxLen: number, fallback = ''): string {
  const cleaned = (val ?? '').trim();
  if (!cleaned) return fallback.slice(0, maxLen);
  return cleaned.slice(0, maxLen);
}

function sanitizeDocId(raw: string | undefined, prefix: string): string {
  const cleaned = (raw ?? '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 128);
  return cleaned || `${prefix}-${Date.now()}`;
}

// =========================================================================
// GOOGLE AUTHENTICATION & EXCLUSIVE SUPER ADMIN / RBAC
// =========================================================================
export async function signInWithGoogle(): Promise<User> {
  const cred = await signInWithPopup(auth, googleProvider);
  return cred.user;
}

export async function signOutGoogle(): Promise<void> {
  await signOut(auth);
}

export function subscribeAuthState(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

export function checkIsSuperAdmin(user: User | null): boolean {
  if (!user || !user.email || !user.emailVerified) return false;
  return user.email.toLowerCase() === SUPER_ADMIN_EMAIL;
}

export async function checkIsAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (checkIsSuperAdmin(user)) {
    return true;
  }
  try {
    const byUid = await getDoc(doc(db, 'admins', user.uid));
    if (byUid.exists()) return true;
    const cleanEmail = user.email?.trim().toLowerCase();
    if (cleanEmail) {
      const byEmail = await getDoc(doc(db, 'admins', cleanEmail));
      if (byEmail.exists()) return true;
    }
    return false;
  } catch {
    return false;
  }
}

export async function fetchAdminUsers(): Promise<AdminUserRecord[]> {
  const path = 'admins';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    const list: AdminUserRecord[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data() as Partial<AdminUserRecord>;
      list.push({
        id: docSnap.id,
        email: d.email || docSnap.id,
        name: d.name || d.email || 'Pengurus S.A. Consulting',
        role: d.role === 'pengurus' ? 'pengurus' : 'admin',
        addedBy: d.addedBy || SUPER_ADMIN_EMAIL,
        addedAt: d.addedAt,
      });
    });
    return list.sort((a, b) => a.email.localeCompare(b.email));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addAdminUser(input: {
  email: string;
  name: string;
  role: AdminRole;
}): Promise<AdminUserRecord> {
  const cleanEmail = input.email.trim().toLowerCase();
  if (!cleanEmail || !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(cleanEmail)) {
    throw new Error('Format alamat email Google tidak valid.');
  }
  if (cleanEmail === SUPER_ADMIN_EMAIL) {
    throw new Error('Email Super Admin utama sudah memiliki akses penuh secara permanen.');
  }
  const cleanId = cleanEmail.slice(0, 160);
  const path = `admins/${cleanId}`;
  const record: AdminUserRecord = {
    id: cleanId,
    email: cleanId,
    name: clampStr(input.name, 120, cleanEmail.split('@')[0]),
    role: input.role === 'pengurus' ? 'pengurus' : 'admin',
    addedBy: SUPER_ADMIN_EMAIL,
    addedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'admins', cleanId), record);
    return record;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeAdminUser(adminId: string): Promise<void> {
  const path = `admins/${adminId}`;
  try {
    await deleteDoc(doc(db, 'admins', adminId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// =========================================================================
// ACADEMY MEMBER PROFILES & PROGRESS (FIRESTORE)
// =========================================================================
export async function fetchOrCreateAcademyMember(user: User): Promise<AcademyMemberProfile> {
  const path = `academy_members/${user.uid}`;
  const memberRef = doc(db, 'academy_members', user.uid);
  try {
    const snap = await getDoc(memberRef);
    if (snap.exists()) {
      const data = snap.data() as AcademyMemberProfile;
      const safeName =
        data.participantName && data.participantName !== 'Budi Santoso, S.E.'
          ? data.participantName
          : user.displayName || user.email?.split('@')[0] || 'Peserta S.A. Academy';
      return {
        uid: data.uid || user.uid,
        email: data.email || user.email || '',
        participantName: clampStr(safeName, 120, 'Peserta S.A. Academy'),
        photoURL: clampStr(data.photoURL || user.photoURL || undefined, 500, ''),
        role: 'member',
        enrolledCourseIds: Array.isArray(data.enrolledCourseIds)
          ? data.enrolledCourseIds.slice(0, 50)
          : [],
        completedLessonIds: data.completedLessonIds || {},
        activeCourseId: clampStr(data.activeCourseId, 80, DEFAULT_LMS_STATE.activeCourseId),
        activeLessonByCourse: data.activeLessonByCourse || {},
        registeredClinicIds: Array.isArray(data.registeredClinicIds)
          ? data.registeredClinicIds.slice(0, 50)
          : [],
        purchaseHistory: Array.isArray(data.purchaseHistory)
          ? data.purchaseHistory.slice(0, 50)
          : [],
        subscriptionPlan: data.subscriptionPlan === 'subscription' ? 'subscription' : 'free',
        subscriptionStatus:
          data.subscriptionStatus === 'active' || data.subscriptionStatus === 'expired'
            ? data.subscriptionStatus
            : 'free',
        subscriptionStartedAt: clampStr(data.subscriptionStartedAt, 80, ''),
        subscriptionExpiresAt: clampStr(data.subscriptionExpiresAt, 80, ''),
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
      };
    }

    const safeName = clampStr(
      user.displayName || user.email?.split('@')[0] || undefined,
      120,
      'Peserta S.A. Academy'
    );
    const safeEmail = clampStr(user.email || undefined, 160, 'member@saconsulting.asia');
    const safePhoto = clampStr(user.photoURL || undefined, 500, '');

    const newProfile: AcademyMemberProfile = {
      uid: user.uid,
      email: safeEmail,
      participantName: safeName,
      photoURL: safePhoto,
      role: 'member',
      enrolledCourseIds: [],
      completedLessonIds: {},
      activeCourseId: clampStr(DEFAULT_LMS_STATE.activeCourseId, 80, 'course-oss-rba'),
      activeLessonByCourse: {},
      registeredClinicIds: [],
      purchaseHistory: [],
      subscriptionPlan: 'free',
      subscriptionStatus: 'free',
      subscriptionStartedAt: '',
      subscriptionExpiresAt: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(memberRef, newProfile);
    return newProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateAcademyMember(
  uid: string,
  patch: Partial<
    Pick<
      AcademyMemberProfile,
      | 'participantName'
      | 'photoURL'
      | 'enrolledCourseIds'
      | 'completedLessonIds'
      | 'activeCourseId'
      | 'activeLessonByCourse'
      | 'registeredClinicIds'
      | 'purchaseHistory'
      | 'subscriptionPlan'
      | 'subscriptionStatus'
      | 'subscriptionStartedAt'
      | 'subscriptionExpiresAt'
    >
  >
): Promise<void> {
  const path = `academy_members/${uid}`;
  const cleanPatch: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (patch.participantName !== undefined) {
    cleanPatch.participantName = clampStr(patch.participantName, 120, 'Peserta S.A. Academy');
  }
  if (patch.photoURL !== undefined) {
    cleanPatch.photoURL = clampStr(patch.photoURL, 500, '');
  }
  if (patch.enrolledCourseIds !== undefined) {
    cleanPatch.enrolledCourseIds = patch.enrolledCourseIds.slice(0, 50);
  }
  if (patch.completedLessonIds !== undefined) {
    cleanPatch.completedLessonIds = patch.completedLessonIds;
  }
  if (patch.activeCourseId !== undefined) {
    cleanPatch.activeCourseId = clampStr(patch.activeCourseId, 80, '');
  }
  if (patch.activeLessonByCourse !== undefined) {
    cleanPatch.activeLessonByCourse = patch.activeLessonByCourse;
  }
  if (patch.registeredClinicIds !== undefined) {
    cleanPatch.registeredClinicIds = patch.registeredClinicIds.slice(0, 50);
  }
  if (patch.purchaseHistory !== undefined) {
    cleanPatch.purchaseHistory = patch.purchaseHistory.slice(0, 50);
  }
  if (patch.subscriptionPlan !== undefined) {
    cleanPatch.subscriptionPlan =
      patch.subscriptionPlan === 'subscription' ? 'subscription' : 'free';
  }
  if (patch.subscriptionStatus !== undefined) {
    cleanPatch.subscriptionStatus =
      patch.subscriptionStatus === 'active' || patch.subscriptionStatus === 'expired'
        ? patch.subscriptionStatus
        : 'free';
  }
  if (patch.subscriptionStartedAt !== undefined) {
    cleanPatch.subscriptionStartedAt = clampStr(patch.subscriptionStartedAt, 80, '');
  }
  if (patch.subscriptionExpiresAt !== undefined) {
    cleanPatch.subscriptionExpiresAt = clampStr(patch.subscriptionExpiresAt, 80, '');
  }

  try {
    await updateDoc(doc(db, 'academy_members', uid), cleanPatch);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchAllAcademyMembers(): Promise<AcademyMemberProfile[]> {
  const path = 'academy_members';
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    const list: AcademyMemberProfile[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data() as AcademyMemberProfile;
      list.push({
        ...data,
        uid: docSnap.id,
        enrolledCourseIds: Array.isArray(data.enrolledCourseIds) ? data.enrolledCourseIds : [],
        completedLessonIds: data.completedLessonIds || {},
        registeredClinicIds: Array.isArray(data.registeredClinicIds) ? data.registeredClinicIds : [],
        purchaseHistory: Array.isArray(data.purchaseHistory) ? data.purchaseHistory : [],
        subscriptionPlan: data.subscriptionPlan === 'subscription' ? 'subscription' : 'free',
        subscriptionStatus:
          data.subscriptionStatus === 'active' || data.subscriptionStatus === 'expired'
            ? data.subscriptionStatus
            : 'free',
        subscriptionStartedAt: data.subscriptionStartedAt || '',
        subscriptionExpiresAt: data.subscriptionExpiresAt || '',
      });
    });
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminUpdateMemberAccess(
  uid: string,
  patch: Partial<
    Pick<
      AcademyMemberProfile,
      | 'enrolledCourseIds'
      | 'participantName'
      | 'registeredClinicIds'
      | 'subscriptionPlan'
      | 'subscriptionStatus'
      | 'subscriptionStartedAt'
      | 'subscriptionExpiresAt'
    >
  >
): Promise<void> {
  const path = `academy_members/${uid}`;
  const cleanPatch: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };
  if (patch.enrolledCourseIds !== undefined) {
    cleanPatch.enrolledCourseIds = patch.enrolledCourseIds.slice(0, 50);
  }
  if (patch.participantName !== undefined) {
    cleanPatch.participantName = clampStr(patch.participantName, 120, 'Peserta S.A. Academy');
  }
  if (patch.registeredClinicIds !== undefined) {
    cleanPatch.registeredClinicIds = patch.registeredClinicIds.slice(0, 50);
  }
  if (patch.subscriptionPlan !== undefined) {
    cleanPatch.subscriptionPlan =
      patch.subscriptionPlan === 'subscription' ? 'subscription' : 'free';
  }
  if (patch.subscriptionStatus !== undefined) {
    cleanPatch.subscriptionStatus =
      patch.subscriptionStatus === 'active' || patch.subscriptionStatus === 'expired'
        ? patch.subscriptionStatus
        : 'free';
  }
  if (patch.subscriptionStartedAt !== undefined) {
    cleanPatch.subscriptionStartedAt = clampStr(patch.subscriptionStartedAt, 80, '');
  }
  if (patch.subscriptionExpiresAt !== undefined) {
    cleanPatch.subscriptionExpiresAt = clampStr(patch.subscriptionExpiresAt, 80, '');
  }
  try {
    await updateDoc(doc(db, 'academy_members', uid), cleanPatch);
    emitDataUpdated();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// =========================================================================
// ACADEMY SUBSCRIPTION & FREE MODE SETTINGS (FIRESTORE)
// =========================================================================
const SUBSCRIPTION_CACHE_KEY = 'sa_consulting_academy_subscription';

export async function fetchSubscriptionConfig(): Promise<AcademySubscriptionConfig> {
  const path = 'academy_settings/subscription';
  try {
    const snap = await getDoc(doc(db, 'academy_settings', 'subscription'));
    if (snap.exists()) {
      const d = snap.data() as Partial<AcademySubscriptionConfig>;
      const config: AcademySubscriptionConfig = {
        id: 'subscription',
        planName: clampStr(d.planName, 160, DEFAULT_SUBSCRIPTION_CONFIG.planName),
        price: Math.max(0, Number(d.price ?? DEFAULT_SUBSCRIPTION_CONFIG.price)),
        originalPrice:
          typeof d.originalPrice === 'number' && d.originalPrice > 0
            ? d.originalPrice
            : undefined,
        billingLabel: clampStr(d.billingLabel, 80, DEFAULT_SUBSCRIPTION_CONFIG.billingLabel),
        durationDays: Math.max(
          0,
          Math.min(3650, Number(d.durationDays ?? DEFAULT_SUBSCRIPTION_CONFIG.durationDays))
        ),
        badge: clampStr(d.badge, 60, DEFAULT_SUBSCRIPTION_CONFIG.badge),
        description: clampStr(d.description, 600, DEFAULT_SUBSCRIPTION_CONFIG.description),
        freeModeEnabled:
          typeof d.freeModeEnabled === 'boolean'
            ? d.freeModeEnabled
            : DEFAULT_SUBSCRIPTION_CONFIG.freeModeEnabled,
        freeModeNote: clampStr(d.freeModeNote, 300, DEFAULT_SUBSCRIPTION_CONFIG.freeModeNote),
        benefits:
          Array.isArray(d.benefits) && d.benefits.length > 0
            ? d.benefits.slice(0, 12)
            : DEFAULT_SUBSCRIPTION_CONFIG.benefits,
      };
      localStorage.setItem(SUBSCRIPTION_CACHE_KEY, JSON.stringify(config));
      return config;
    }
  } catch (err) {
    console.warn('fetchSubscriptionConfig fallback:', err);
  }

  try {
    const cached = localStorage.getItem(SUBSCRIPTION_CACHE_KEY);
    if (cached) {
      return JSON.parse(cached) as AcademySubscriptionConfig;
    }
  } catch {
    // ignore cache error
  }
  return DEFAULT_SUBSCRIPTION_CONFIG;
}

export async function saveSubscriptionConfig(
  config: AcademySubscriptionConfig
): Promise<AcademySubscriptionConfig> {
  const path = 'academy_settings/subscription';
  const cleanBenefits = (config.benefits || [])
    .map((b) => b.trim())
    .filter(Boolean)
    .slice(0, 12);
  const clean: AcademySubscriptionConfig = {
    id: 'subscription',
    planName: clampStr(config.planName, 160, DEFAULT_SUBSCRIPTION_CONFIG.planName),
    price: Math.max(0, Math.min(100000000, Number(config.price) || 0)),
    ...(typeof config.originalPrice === 'number' && config.originalPrice > 0
      ? { originalPrice: Math.min(100000000, Number(config.originalPrice)) }
      : {}),
    billingLabel: clampStr(config.billingLabel, 80, DEFAULT_SUBSCRIPTION_CONFIG.billingLabel),
    durationDays: Math.max(0, Math.min(3650, Number(config.durationDays) || 0)),
    badge: clampStr(config.badge, 60, DEFAULT_SUBSCRIPTION_CONFIG.badge),
    description: clampStr(config.description, 600, DEFAULT_SUBSCRIPTION_CONFIG.description),
    freeModeEnabled: Boolean(config.freeModeEnabled),
    freeModeNote: clampStr(config.freeModeNote, 300, DEFAULT_SUBSCRIPTION_CONFIG.freeModeNote),
    benefits:
      cleanBenefits.length > 0 ? cleanBenefits : DEFAULT_SUBSCRIPTION_CONFIG.benefits,
  };

  try {
    await setDoc(doc(db, 'academy_settings', 'subscription'), {
      ...clean,
      updatedAt: serverTimestamp(),
    });
    localStorage.setItem(SUBSCRIPTION_CACHE_KEY, JSON.stringify(clean));
    emitDataUpdated();
    return clean;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// =========================================================================
// ACADEMY COURSES & LIVE CLINICS (FIRESTORE + DEFAULT MERGE)
// =========================================================================
export async function fetchAcademyCourses(): Promise<AcademyCourse[]> {
  const path = 'academy_courses';
  try {
    const snap = await getDocs(query(collection(db, path), limit(50)));
    if (snap.empty) {
      return ACADEMY_COURSES;
    }
    const courseMap = new Map<string, AcademyCourse>();
    ACADEMY_COURSES.forEach((def) => courseMap.set(def.id, def));
    snap.forEach((docSnap) => {
      const data = docSnap.data() as AcademyCourse;
      courseMap.set(docSnap.id, { ...data, id: docSnap.id });
    });

    return Array.from(courseMap.values()).filter((c) => !c.deleted);
  } catch (error) {
    console.warn('fetchAcademyCourses fallback to defaults:', error);
    return ACADEMY_COURSES;
  }
}

export async function saveAcademyCourse(course: AcademyCourse): Promise<void> {
  const cleanId = sanitizeDocId(course.id, 'course');
  const path = `academy_courses/${cleanId}`;
  const safeChapters =
    course.chapters.length > 0
      ? course.chapters.slice(0, 20)
      : [
          {
            id: `${cleanId}-ch1`,
            title: 'Bab 1: Pengantar & Kerangka Regulasi',
            lessons: [
              {
                id: `${cleanId}-l1`,
                title: 'Pengantar Materi & Checklist Persyaratan',
                duration: '15:00',
                isFreePreview: true,
                summaryPoints: ['Poin pembahasan utama materi kelas.'],
                regulationNote: 'Disesuaikan dengan pembaruan regulasi tahun 2026.',
                templates: [],
              },
            ],
          },
        ];

  const computedModules = Math.max(
    1,
    Math.min(
      100,
      safeChapters.reduce((sum, ch) => sum + ch.lessons.length, 0) || course.moduleCount || 1
    )
  );

  try {
    const cleanPayload: Record<string, unknown> = {
      id: cleanId,
      slug: clampStr(course.slug || cleanId, 140, cleanId),
      title: clampStr(course.title, 160, 'Kelas Baru S.A. Academy'),
      subtitle: clampStr(course.subtitle, 500, 'Materi pelatihan teknis perizinan usaha oleh praktisi.'),
      category: course.category,
      price: Math.max(0, Math.min(100000000, Number(course.price) || 0)),
      moduleCount: computedModules,
      totalDuration: clampStr(course.totalDuration, 60, '4 Jam'),
      level: course.level,
      badge: clampStr(course.badge, 40, 'Updated 2026'),
      instructor: {
        name: clampStr(course.instructor?.name, 120, 'Tim Praktisi S.A. Consulting'),
        role: clampStr(course.instructor?.role, 120, 'Senior Licensing Consultant'),
        credentials: clampStr(
          course.instructor?.credentials,
          240,
          'Praktisi Perizinan PT. Sinergi Anugrah Nusantara'
        ),
      },
      coverImage: clampStr(
        course.coverImage,
        500,
        '/src/assets/images/course_oss_rba_1798525462392.jpg'
      ),
      highlights: (course.highlights || [])
        .map((h) => h.trim())
        .filter(Boolean)
        .slice(0, 10),
      chapters: safeChapters,
      templates: (course.templates || []).slice(0, 20),
      regulationUpdates: (course.regulationUpdates || []).slice(0, 20),
      certificatePrefix: clampStr(course.certificatePrefix, 40, 'SAC-ACAD'),
      deleted: Boolean(course.deleted),
      updatedAt: serverTimestamp(),
    };
    if (typeof course.originalPrice === 'number' && course.originalPrice > 0) {
      cleanPayload.originalPrice = Math.min(100000000, Number(course.originalPrice));
    }
    await setDoc(doc(db, 'academy_courses', cleanId), cleanPayload);
    emitDataUpdated();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteAcademyCourse(courseId: string): Promise<void> {
  const path = `academy_courses/${courseId}`;
  const builtIn = ACADEMY_COURSES.find((d) => d.id === courseId);
  try {
    if (builtIn) {
      await saveAcademyCourse({ ...builtIn, deleted: true });
    } else {
      await deleteDoc(doc(db, 'academy_courses', courseId));
      emitDataUpdated();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAcademyClinics(): Promise<AcademyClinic[]> {
  const path = 'academy_clinics';
  try {
    const snap = await getDocs(query(collection(db, path), limit(50)));
    if (snap.empty) {
      return ACADEMY_LIVE_CLINICS;
    }
    const firestoreClinics = new Map<string, AcademyClinic>();
    snap.forEach((docSnap) => {
      const data = docSnap.data() as AcademyClinic;
      firestoreClinics.set(docSnap.id, { ...data, id: docSnap.id });
    });

    const merged: AcademyClinic[] = ACADEMY_LIVE_CLINICS.map(
      (def) => firestoreClinics.get(def.id) || def
    );
    firestoreClinics.forEach((clinic, id) => {
      if (!ACADEMY_LIVE_CLINICS.some((d) => d.id === id)) {
        merged.push(clinic);
      }
    });
    return merged;
  } catch (error) {
    console.warn('fetchAcademyClinics fallback to defaults:', error);
    return ACADEMY_LIVE_CLINICS;
  }
}

export async function saveAcademyClinic(clinic: AcademyClinic): Promise<void> {
  const cleanId = sanitizeDocId(clinic.id, 'clinic');
  const path = `academy_clinics/${cleanId}`;
  try {
    await setDoc(doc(db, 'academy_clinics', cleanId), {
      id: cleanId,
      dateLabel: clampStr(clinic.dateLabel, 80, 'Jadwal Terbaru'),
      timeLabel: clampStr(clinic.timeLabel, 60, '19:00 WIB'),
      topic: clampStr(clinic.topic, 200, 'Sesi Bedah Kasus Perizinan'),
      category: clampStr(clinic.category, 80, 'OSS RBA'),
      speaker: clampStr(clinic.speaker, 120, 'Konsultan Senior S.A. Consulting'),
      speakerRole: clampStr(clinic.speakerRole, 120, 'Praktisi Perizinan'),
      platform: clampStr(clinic.platform, 80, 'Zoom Meeting Interaktif'),
      remainingSeats: Math.max(0, Math.min(1000, Number(clinic.remainingSeats) || 0)),
      description: clampStr(
        clinic.description,
        500,
        'Sesi tanya jawab langsung bersama mentor S.A. Consulting.'
      ),
      updatedAt: serverTimestamp(),
    });
    emitDataUpdated();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// =========================================================================
// CORPORATE CMS: ARTICLES, ORDERS, SERVICES & PRICES, GALLERY
// (Merge Firestore documents over built-in defaults + soft-delete tombstones)
// =========================================================================
function normalizeArticleDoc(id: string, data: Record<string, unknown>): ArticleItem {
  const authorObj = (data.author as ArticleItem['author']) || undefined;
  return {
    id,
    title: String(data.title || 'Artikel S.A. Consulting'),
    slug: String(data.slug || id),
    category: String(data.category || 'Legalitas Usaha'),
    excerpt: String(data.excerpt || ''),
    content: String(data.content || ''),
    publishedAt: String(data.publishedAt || data.date || 'Terbaru'),
    readTime: String(data.readTime || '5 Menit Baca'),
    imageUrl: String(
      data.imageUrl || data.image || '/src/assets/images/course_oss_rba_1798525462392.jpg'
    ),
    tags: Array.isArray(data.tags) ? (data.tags as string[]) : ['Perizinan', 'Legalitas'],
    featured: typeof data.featured === 'boolean' ? data.featured : undefined,
    deleted: Boolean(data.deleted),
    author: authorObj && authorObj.name
      ? authorObj
      : {
          name: 'Tim Legal S.A. Consulting',
          role: 'Senior Legal Specialist',
          avatar: '/logo.png',
        },
  };
}

export const fetchArticles = async (): Promise<ArticleItem[]> => {
  try {
    const articlesCol = collection(db, 'articles');
    const snapshot = await getDocs(query(articlesCol, limit(100)));

    const mergedMap = new Map<string, ArticleItem>();
    ARTICLES_DATA.forEach((def) => mergedMap.set(def.id, def));

    if (!snapshot.empty) {
      snapshot.forEach((docSnap) => {
        const normalized = normalizeArticleDoc(
          docSnap.id,
          docSnap.data() as Record<string, unknown>
        );
        mergedMap.set(docSnap.id, normalized);
      });
    }

    const active = Array.from(mergedMap.values()).filter((a) => !a.deleted);
    localStorage.setItem('sa_consulting_articles', JSON.stringify(active));
    return active;
  } catch (err) {
    console.warn('Firestore articles fetch fallback to local storage:', err);
  }

  const localSaved = localStorage.getItem('sa_consulting_articles');
  if (localSaved) {
    try {
      const parsed = JSON.parse(localSaved) as ArticleItem[];
      return parsed.filter((a) => !a.deleted);
    } catch {
      return ARTICLES_DATA;
    }
  }
  return ARTICLES_DATA;
};

export const saveArticle = async (
  article: Partial<ArticleItem>,
  isNew: boolean
): Promise<ArticleItem[]> => {
  const cleanId = sanitizeDocId(article.id, 'art');
  const title = clampStr(article.title, 240, 'Judul Artikel Baru');
  const category = clampStr(article.category, 100, 'Dapur MBG & Halal');
  const content = clampStr(article.content, 40000, title);

  const completeArticle: ArticleItem = {
    id: cleanId,
    title,
    slug: clampStr(
      article.slug ||
        title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, ''),
      180,
      cleanId
    ),
    category,
    excerpt: clampStr(article.excerpt, 600, ''),
    content,
    author: {
      name: clampStr(article.author?.name, 120, 'Tim Legal S.A. Consulting'),
      role: clampStr(article.author?.role, 120, 'Konsultan Perizinan Utama'),
      avatar: clampStr(article.author?.avatar, 500, '/logo.png'),
    },
    publishedAt: clampStr(
      article.publishedAt,
      80,
      new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    ),
    readTime: clampStr(article.readTime, 60, '5 Menit Baca'),
    imageUrl: clampStr(
      article.imageUrl,
      1000,
      '/src/assets/images/course_oss_rba_1798525462392.jpg'
    ),
    tags:
      article.tags && article.tags.length > 0
        ? article.tags.slice(0, 12)
        : ['Perizinan', 'Legalitas'],
    featured: Boolean(article.featured),
    deleted: false,
  };

  const path = `articles/${cleanId}`;
  try {
    await setDoc(doc(db, 'articles', cleanId), {
      ...completeArticle,
      image: completeArticle.imageUrl,
      date: completeArticle.publishedAt,
      updatedAt: Date.now(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }

  const currentList = await fetchArticles();
  const nextList = isNew
    ? [completeArticle, ...currentList.filter((a) => a.id !== cleanId)]
    : currentList.map((a) => (a.id === cleanId ? completeArticle : a));

  localStorage.setItem('sa_consulting_articles', JSON.stringify(nextList));
  emitDataUpdated();
  return nextList;
};

export const deleteArticle = async (id: string): Promise<ArticleItem[]> => {
  const path = `articles/${id}`;
  const builtIn = ARTICLES_DATA.find((a) => a.id === id);

  try {
    if (builtIn) {
      await setDoc(doc(db, 'articles', id), {
        id: builtIn.id,
        title: clampStr(builtIn.title, 240, 'Deleted'),
        category: clampStr(builtIn.category, 100, 'Legalitas'),
        content: clampStr(builtIn.content, 40000, 'Deleted'),
        deleted: true,
        updatedAt: Date.now(),
      });
    } else {
      await deleteDoc(doc(db, 'articles', id));
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }

  const nextList = (await fetchArticles()).filter((a) => a.id !== id);
  localStorage.setItem('sa_consulting_articles', JSON.stringify(nextList));
  emitDataUpdated();
  return nextList;
};

export const fetchOrderByTrackingId = async (trackingId: string): Promise<OrderStatus | null> => {
  const cleanId = trackingId.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '-');
  if (!cleanId) return null;
  try {
    const snap = await getDoc(doc(db, 'orders', cleanId));
    if (snap.exists()) {
      const data = snap.data();
      return {
        trackingId: snap.id,
        clientName: data.clientName || 'Nama Klien',
        companyName: data.companyName || 'PT / CV Pemohon',
        serviceName: data.serviceName || 'Layanan Perizinan Legalitas',
        currentStepIndex: data.currentStepIndex ?? 0,
        estimatedCompletion: data.estimatedCompletion || '3 Hari Kerja',
        steps: data.steps || [],
      };
    }
  } catch (err) {
    console.warn('Firestore order lookup warning:', err);
  }

  const savedOrdersStr = localStorage.getItem('sa_consulting_orders');
  if (savedOrdersStr) {
    try {
      const list = JSON.parse(savedOrdersStr) as OrderStatus[];
      return list.find((o) => o.trackingId.toUpperCase() === cleanId) || null;
    } catch {
      return null;
    }
  }
  return null;
};

export const fetchOrders = async (): Promise<OrderStatus[]> => {
  try {
    const ordersCol = collection(db, 'orders');
    const snapshot = await getDocs(query(ordersCol, limit(100)));

    if (!snapshot.empty) {
      const items: OrderStatus[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        items.push({
          trackingId: docSnap.id,
          clientName: data.clientName || 'Nama Klien',
          companyName: data.companyName || 'PT / CV Pemohon',
          serviceName: data.serviceName || 'Layanan Perizinan Legalitas',
          currentStepIndex: data.currentStepIndex ?? 0,
          estimatedCompletion: data.estimatedCompletion || '3 Hari Kerja',
          steps: data.steps || [],
        });
      });

      localStorage.setItem('sa_consulting_orders', JSON.stringify(items));
      return items;
    }
  } catch (err) {
    console.warn('Firestore orders fetch warning:', err);
  }

  const savedOrdersStr = localStorage.getItem('sa_consulting_orders');
  if (savedOrdersStr) {
    try {
      return JSON.parse(savedOrdersStr);
    } catch {
      return [];
    }
  }
  return [];
};

export const saveOrder = async (order: OrderStatus): Promise<OrderStatus[]> => {
  const cleanId = sanitizeDocId(order.trackingId.toUpperCase(), 'SA-2026');
  const cleanOrder: OrderStatus = {
    trackingId: cleanId,
    clientName: clampStr(order.clientName, 160, 'Pemohon'),
    companyName: clampStr(order.companyName, 200, 'PT / CV Pemohon'),
    serviceName: clampStr(order.serviceName, 240, 'Layanan Perizinan Legalitas'),
    currentStepIndex: Math.max(0, Math.min(20, Number(order.currentStepIndex) || 0)),
    estimatedCompletion: clampStr(order.estimatedCompletion, 120, '3 Hari Kerja'),
    steps: (order.steps || []).slice(0, 20),
  };

  const path = `orders/${cleanId}`;
  try {
    await setDoc(doc(db, 'orders', cleanId), {
      ...cleanOrder,
      updatedAt: Date.now(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }

  const savedOrdersStr = localStorage.getItem('sa_consulting_orders');
  let currentOrders: OrderStatus[] = [];
  if (savedOrdersStr) {
    try {
      currentOrders = JSON.parse(savedOrdersStr);
    } catch {
      currentOrders = [];
    }
  }

  const existingIdx = currentOrders.findIndex(
    (o) => o.trackingId.toUpperCase() === cleanId
  );
  if (existingIdx >= 0) {
    currentOrders[existingIdx] = cleanOrder;
  } else {
    currentOrders = [cleanOrder, ...currentOrders];
  }

  localStorage.setItem('sa_consulting_orders', JSON.stringify(currentOrders));
  emitDataUpdated();
  return fetchOrders();
};

export const deleteOrder = async (trackingId: string): Promise<OrderStatus[]> => {
  const cleanId = trackingId.toUpperCase();
  const path = `orders/${cleanId}`;
  try {
    await deleteDoc(doc(db, 'orders', cleanId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }

  const savedOrdersStr = localStorage.getItem('sa_consulting_orders');
  let currentOrders: OrderStatus[] = [];
  if (savedOrdersStr) {
    try {
      currentOrders = JSON.parse(savedOrdersStr);
    } catch {
      currentOrders = [];
    }
  }
  currentOrders = currentOrders.filter((o) => o.trackingId.toUpperCase() !== cleanId);
  localStorage.setItem('sa_consulting_orders', JSON.stringify(currentOrders));
  emitDataUpdated();
  return currentOrders;
};

function normalizeServiceDoc(id: string, data: Record<string, unknown>): ServiceItem {
  return {
    id,
    numId: String(data.numId || '000'),
    code: String(data.code || 'SVC-000'),
    title: String(data.title || ''),
    category: (data.category as ServiceItem['category']) || 'legalitas-usaha',
    categoryLabel: String(data.categoryLabel || 'Legalitas Usaha'),
    description: String(data.description || ''),
    priceStart: Math.max(0, Number(data.priceStart) || 0),
    duration: String(data.duration || '3-5 Hari Kerja'),
    popular: Boolean(data.popular),
    features: Array.isArray(data.features) ? (data.features as string[]) : [],
    requirements: Array.isArray(data.requirements) ? (data.requirements as string[]) : [],
    outputDocuments: Array.isArray(data.outputDocuments) ? (data.outputDocuments as string[]) : [],
    iconName: String(data.iconName || 'ShieldCheck'),
    deleted: Boolean(data.deleted),
  };
}

export const fetchServices = async (): Promise<ServiceItem[]> => {
  try {
    const servicesCol = collection(db, 'services');
    const snapshot = await getDocs(query(servicesCol, limit(300)));

    const mergedMap = new Map<string, ServiceItem>();
    ALL_175_SERVICES.forEach((def) => mergedMap.set(def.id, def));

    if (!snapshot.empty) {
      snapshot.forEach((docSnap) => {
        const normalized = normalizeServiceDoc(
          docSnap.id,
          docSnap.data() as Record<string, unknown>
        );
        mergedMap.set(docSnap.id, normalized);
      });
    }

    const active = Array.from(mergedMap.values()).filter((s) => !s.deleted);
    localStorage.setItem('sa_consulting_services', JSON.stringify(active));
    return active;
  } catch (err) {
    console.warn('Firestore services fetch fallback:', err);
  }

  const savedServicesStr = localStorage.getItem('sa_consulting_services');
  if (savedServicesStr) {
    try {
      const parsed = JSON.parse(savedServicesStr) as ServiceItem[];
      return parsed.filter((s) => !s.deleted);
    } catch {
      return ALL_175_SERVICES;
    }
  }
  return ALL_175_SERVICES;
};

export const saveService = async (
  service: Partial<ServiceItem>,
  isNew: boolean
): Promise<ServiceItem[]> => {
  const cleanId = sanitizeDocId(service.id, 'svc');
  const completeService: ServiceItem = {
    id: cleanId,
    numId: clampStr(service.numId, 20, '000'),
    code: clampStr(service.code, 40, `LGL-${Date.now().toString().slice(-4)}`),
    title: clampStr(service.title, 240, 'Layanan Perizinan Baru'),
    category: (service.category || 'legalitas-usaha') as ServiceItem['category'],
    categoryLabel: clampStr(service.categoryLabel, 120, 'Legalitas Usaha'),
    description: clampStr(service.description, 1500, ''),
    priceStart: Math.max(0, Math.min(10000000000, Number(service.priceStart) || 0)),
    duration: clampStr(service.duration, 80, '3-5 Hari Kerja'),
    popular: Boolean(service.popular),
    features:
      service.features && service.features.length > 0
        ? service.features.slice(0, 20)
        : ['Konsultasi Legalitas Gratis', 'Proses Cepat & Transparan'],
    requirements:
      service.requirements && service.requirements.length > 0
        ? service.requirements.slice(0, 20)
        : ['KTP & NPWP Pemohon', 'Draft Dokumen Legal'],
    outputDocuments:
      service.outputDocuments && service.outputDocuments.length > 0
        ? service.outputDocuments.slice(0, 20)
        : ['Dokumen Resmi Legalitas'],
    iconName: clampStr(service.iconName, 60, 'ShieldCheck'),
    deleted: false,
  };

  const path = `services/${cleanId}`;
  try {
    await setDoc(doc(db, 'services', cleanId), {
      ...completeService,
      updatedAt: Date.now(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }

  const current = await fetchServices();
  const nextList = isNew
    ? [completeService, ...current.filter((s) => s.id !== cleanId)]
    : current.map((s) => (s.id === cleanId ? completeService : s));

  localStorage.setItem('sa_consulting_services', JSON.stringify(nextList));
  emitDataUpdated();
  return nextList;
};

export const deleteService = async (id: string): Promise<ServiceItem[]> => {
  const path = `services/${id}`;
  const builtIn = ALL_175_SERVICES.find((s) => s.id === id);

  try {
    if (builtIn) {
      await setDoc(doc(db, 'services', id), {
        id: builtIn.id,
        title: clampStr(builtIn.title, 240, 'Deleted'),
        category: clampStr(builtIn.category, 80, 'legalitas-usaha'),
        priceStart: Math.max(0, Number(builtIn.priceStart) || 0),
        deleted: true,
        updatedAt: Date.now(),
      });
    } else {
      await deleteDoc(doc(db, 'services', id));
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }

  const nextList = (await fetchServices()).filter((s) => s.id !== id);
  localStorage.setItem('sa_consulting_services', JSON.stringify(nextList));
  emitDataUpdated();
  return nextList;
};

function normalizeGalleryDoc(id: string, d: Record<string, unknown>): GalleryItem {
  return {
    id,
    title: String(d.title || 'Foto Kegiatan'),
    category: (d.category as GalleryItem['category']) || 'event',
    categoryLabel: String(d.categoryLabel || 'Coaching Clinic & Event'),
    image: String(
      d.image || d.imageUrl || '/src/assets/images/academy_hero_briefing_1798525461257.jpg'
    ),
    date: String(d.date || 'Terbaru'),
    client: String(d.client || 'Klien S.A. Consulting'),
    location: String(d.location || 'Indonesia'),
    description: String(d.description || ''),
    deleted: Boolean(d.deleted),
  };
}

export const fetchGalleryItems = async (): Promise<GalleryItem[]> => {
  try {
    const galCol = collection(db, 'gallery');
    const snapshot = await getDocs(query(galCol, limit(100)));

    const mergedMap = new Map<string, GalleryItem>();
    DEFAULT_GALLERY_ITEMS.forEach((def) => mergedMap.set(def.id, def));

    if (!snapshot.empty) {
      snapshot.forEach((docSnap) => {
        const normalized = normalizeGalleryDoc(
          docSnap.id,
          docSnap.data() as Record<string, unknown>
        );
        mergedMap.set(docSnap.id, normalized);
      });
    }

    const active = Array.from(mergedMap.values()).filter((g) => !g.deleted);
    localStorage.setItem('sa_consulting_gallery', JSON.stringify(active));
    return active;
  } catch (err) {
    console.warn('Firestore gallery fetch fallback:', err);
  }

  const localSaved = localStorage.getItem('sa_consulting_gallery');
  if (localSaved) {
    try {
      const parsed = JSON.parse(localSaved) as GalleryItem[];
      return parsed.filter((g) => !g.deleted);
    } catch {
      return DEFAULT_GALLERY_ITEMS;
    }
  }
  return DEFAULT_GALLERY_ITEMS;
};

export const saveGalleryItem = async (
  item: Partial<GalleryItem>,
  isNew: boolean
): Promise<GalleryItem[]> => {
  const cleanId = sanitizeDocId(item.id, 'gal');
  const completeItem: GalleryItem = {
    id: cleanId,
    title: clampStr(item.title, 200, 'Foto Kegiatan S.A. Consulting'),
    category: (item.category || 'event') as GalleryItem['category'],
    categoryLabel: clampStr(item.categoryLabel, 80, 'Coaching Clinic & Event'),
    image: clampStr(
      item.image,
      1000,
      '/src/assets/images/academy_hero_briefing_1798525461257.jpg'
    ),
    date: clampStr(
      item.date,
      80,
      new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
    ),
    client: clampStr(item.client, 160, 'Peserta / Klien S.A. Consulting'),
    location: clampStr(item.location, 160, 'Jakarta'),
    description: clampStr(item.description, 1000, ''),
    deleted: false,
  };

  const path = `gallery/${cleanId}`;
  try {
    await setDoc(doc(db, 'gallery', cleanId), {
      ...completeItem,
      updatedAt: Date.now(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }

  const current = await fetchGalleryItems();
  const nextList = isNew
    ? [completeItem, ...current.filter((g) => g.id !== cleanId)]
    : current.map((g) => (g.id === cleanId ? completeItem : g));

  localStorage.setItem('sa_consulting_gallery', JSON.stringify(nextList));
  emitDataUpdated();
  return nextList;
};

export const deleteGalleryItem = async (id: string): Promise<GalleryItem[]> => {
  const path = `gallery/${id}`;
  const builtIn = DEFAULT_GALLERY_ITEMS.find((g) => g.id === id);

  try {
    if (builtIn) {
      await setDoc(doc(db, 'gallery', id), {
        id: builtIn.id,
        title: clampStr(builtIn.title, 200, 'Deleted'),
        category: clampStr(builtIn.category, 40, 'event'),
        image: clampStr(builtIn.image, 1000, '/berita1.JPG'),
        deleted: true,
        updatedAt: Date.now(),
      });
    } else {
      await deleteDoc(doc(db, 'gallery', id));
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }

  const nextList = (await fetchGalleryItems()).filter((g) => g.id !== id);
  localStorage.setItem('sa_consulting_gallery', JSON.stringify(nextList));
  emitDataUpdated();
  return nextList;
};
