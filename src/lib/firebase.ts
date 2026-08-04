import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  setDoc,
  serverTimestamp,
  query,
  orderBy,
} from 'firebase/firestore';
import { getAuth, signInAnonymously, onAuthStateChanged, User } from 'firebase/auth';
import { ArticleItem, OrderStatus, ServiceItem, GalleryItem } from '../types';
import { ARTICLES_DATA } from '../data/articlesData';
import { ALL_175_SERVICES } from '../data/servicesData';
import { DEFAULT_GALLERY_ITEMS } from '../data/galleryData';

// User's Firebase configuration from old website
export const firebaseConfig = {
  apiKey: "AIzaSyBeOxlbVw9oj7hNrhCZa-ZQ9C7llLS1bno",
  authDomain: "bm-400-english.firebaseapp.com",
  projectId: "bm-400-english",
  storageBucket: "bm-400-english.firebasestorage.app",
  messagingSenderId: "133133083910",
  appId: "1:133133083910:web:9a238ce4cb240306e6aa87",
};

// Initialize Firebase App lazily
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);
export const auth = getAuth(app);

let currentUser: User | null = null;

// Authenticate anonymously on startup
export const initFirebaseAuth = (): Promise<User | null> => {
  return new Promise((resolve) => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        currentUser = user;
        resolve(user);
      } else {
        signInAnonymously(auth)
          .then((cred) => {
            currentUser = cred.user;
            resolve(cred.user);
          })
          .catch((err) => {
            console.warn('Firebase auth warning:', err);
            resolve(null);
          });
      }
    });
  });
};

// ARTICLES HELPER FUNCTIONS
export const fetchArticles = async (): Promise<ArticleItem[]> => {
  try {
    await initFirebaseAuth();
    
    // Try reading from root 'articles' collection
    const articlesCol = collection(db, 'articles');
    const snapshot = await getDocs(articlesCol);
    
    if (!snapshot.empty) {
      const items: ArticleItem[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        items.push({
          id: docSnap.id,
          title: data.title || '',
          slug: data.slug || docSnap.id,
          category: data.category || 'Legalitas Usaha',
          excerpt: data.excerpt || '',
          content: data.content || '',
          publishedAt: data.publishedAt || data.date || 'Terbaru',
          readTime: data.readTime || '5 Menit Baca',
          imageUrl: data.imageUrl || data.image || 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=800',
          tags: data.tags || ['Perizinan', 'Legalitas'],
          author: data.author || {
            name: 'Tim Legal S.A. Consulting',
            role: 'Senior Legal Specialist',
            avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
          },
        });
      });
      
      // Update local storage
      localStorage.setItem('sa_consulting_articles', JSON.stringify(items));
      return items;
    }
  } catch (err) {
    console.warn('Firestore fetch error, falling back to local storage:', err);
  }

  // Fallback to localStorage or default constant
  const localSaved = localStorage.getItem('sa_consulting_articles');
  if (localSaved) {
    try {
      return JSON.parse(localSaved);
    } catch (e) {
      return ARTICLES_DATA;
    }
  }
  return ARTICLES_DATA;
};

export const saveArticle = async (article: Partial<ArticleItem>, isNew: boolean): Promise<ArticleItem[]> => {
  const localSavedStr = localStorage.getItem('sa_consulting_articles');
  let currentArticles: ArticleItem[] = localSavedStr ? JSON.parse(localSavedStr) : ARTICLES_DATA;

  const newId = article.id || `art-${Date.now()}`;
  const completeArticle: ArticleItem = {
    id: newId,
    title: article.title || 'Judul Artikel Baru',
    slug: (article.title || 'artikel-baru').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    category: article.category || 'Dapur MBG & Halal',
    excerpt: article.excerpt || '',
    content: article.content || '',
    author: article.author || {
      name: 'Tim Legal S.A. Consulting',
      role: 'Konsultan Perizinan Utama',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
    },
    publishedAt: article.publishedAt || new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    readTime: article.readTime || '5 Menit Baca',
    imageUrl: article.imageUrl || 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=800',
    tags: article.tags && article.tags.length > 0 ? article.tags : ['Perizinan', 'Legalitas'],
  };

  if (isNew) {
    currentArticles = [completeArticle, ...currentArticles];
  } else {
    currentArticles = currentArticles.map((a) => (a.id === newId ? completeArticle : a));
  }

  // Sync to localStorage
  localStorage.setItem('sa_consulting_articles', JSON.stringify(currentArticles));

  // Sync to Firestore
  try {
    await initFirebaseAuth();
    const docRef = doc(db, 'articles', newId);
    await setDoc(docRef, {
      ...completeArticle,
      image: completeArticle.imageUrl,
      date: completeArticle.publishedAt,
      updatedAt: Date.now(),
    });
  } catch (err) {
    console.warn('Firestore article sync error:', err);
  }

  return currentArticles;
};

export const deleteArticle = async (id: string): Promise<ArticleItem[]> => {
  const localSavedStr = localStorage.getItem('sa_consulting_articles');
  let currentArticles: ArticleItem[] = localSavedStr ? JSON.parse(localSavedStr) : ARTICLES_DATA;
  currentArticles = currentArticles.filter((a) => a.id !== id);

  localStorage.setItem('sa_consulting_articles', JSON.stringify(currentArticles));

  try {
    await initFirebaseAuth();
    const docRef = doc(db, 'articles', id);
    await deleteDoc(docRef);
  } catch (err) {
    console.warn('Firestore article delete error:', err);
  }

  return currentArticles;
};

// ORDERS / TRACKING HELPER FUNCTIONS
export const fetchOrders = async (): Promise<OrderStatus[]> => {
  try {
    await initFirebaseAuth();
    const ordersCol = collection(db, 'orders');
    const snapshot = await getDocs(ordersCol);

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
    console.warn('Firestore orders fetch error:', err);
  }

  const savedOrdersStr = localStorage.getItem('sa_consulting_orders');
  if (savedOrdersStr) {
    try {
      return JSON.parse(savedOrdersStr);
    } catch (e) {
      return [];
    }
  }
  return [];
};

export const saveOrder = async (order: OrderStatus): Promise<OrderStatus[]> => {
  const savedOrdersStr = localStorage.getItem('sa_consulting_orders');
  let currentOrders: OrderStatus[] = savedOrdersStr ? JSON.parse(savedOrdersStr) : [];

  const existingIdx = currentOrders.findIndex((o) => o.trackingId.toUpperCase() === order.trackingId.toUpperCase());
  if (existingIdx >= 0) {
    currentOrders[existingIdx] = order;
  } else {
    currentOrders = [order, ...currentOrders];
  }

  localStorage.setItem('sa_consulting_orders', JSON.stringify(currentOrders));

  try {
    await initFirebaseAuth();
    const docRef = doc(db, 'orders', order.trackingId.toUpperCase());
    await setDoc(docRef, {
      ...order,
      updatedAt: Date.now(),
    });
  } catch (err) {
    console.warn('Firestore order sync error:', err);
  }

  return currentOrders;
};

export const deleteOrder = async (trackingId: string): Promise<OrderStatus[]> => {
  const savedOrdersStr = localStorage.getItem('sa_consulting_orders');
  let currentOrders: OrderStatus[] = savedOrdersStr ? JSON.parse(savedOrdersStr) : [];
  currentOrders = currentOrders.filter((o) => o.trackingId.toUpperCase() !== trackingId.toUpperCase());

  localStorage.setItem('sa_consulting_orders', JSON.stringify(currentOrders));

  try {
    await initFirebaseAuth();
    const docRef = doc(db, 'orders', trackingId.toUpperCase());
    await deleteDoc(docRef);
  } catch (err) {
    console.warn('Firestore order delete error:', err);
  }

  return currentOrders;
};

// SERVICES HELPER FUNCTIONS
export const fetchServices = async (): Promise<ServiceItem[]> => {
  try {
    await initFirebaseAuth();
    const servicesCol = collection(db, 'services');
    const snapshot = await getDocs(servicesCol);

    if (!snapshot.empty) {
      const items: ServiceItem[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        items.push({
          id: docSnap.id,
          numId: data.numId || '000',
          code: data.code || 'SVC-000',
          title: data.title || '',
          category: data.category || 'legalitas-usaha',
          categoryLabel: data.categoryLabel || 'Legalitas Usaha',
          description: data.description || '',
          priceStart: Number(data.priceStart) || 0,
          duration: data.duration || '3-5 Hari Kerja',
          popular: data.popular || false,
          features: data.features || [],
          requirements: data.requirements || [],
          outputDocuments: data.outputDocuments || [],
          iconName: data.iconName || 'ShieldCheck',
        });
      });

      localStorage.setItem('sa_consulting_services', JSON.stringify(items));
      return items;
    }
  } catch (err) {
    console.warn('Firestore services fetch error:', err);
  }

  const savedServicesStr = localStorage.getItem('sa_consulting_services');
  if (savedServicesStr) {
    try {
      return JSON.parse(savedServicesStr);
    } catch (e) {
      return ALL_175_SERVICES;
    }
  }
  return ALL_175_SERVICES;
};

export const saveService = async (service: Partial<ServiceItem>, isNew: boolean): Promise<ServiceItem[]> => {
  const savedServicesStr = localStorage.getItem('sa_consulting_services');
  let currentServices: ServiceItem[] = savedServicesStr ? JSON.parse(savedServicesStr) : ALL_175_SERVICES;

  const newId = service.id || `svc-${Date.now()}`;
  const completeService: ServiceItem = {
    id: newId,
    numId: service.numId || String(currentServices.length + 1).padStart(3, '0'),
    code: service.code || `LGL-CUSTOM-${Date.now().toString().slice(-4)}`,
    title: service.title || 'Layanan Perizinan Baru',
    category: service.category || 'legalitas-usaha',
    categoryLabel: service.categoryLabel || 'Legalitas Usaha',
    description: service.description || '',
    priceStart: Number(service.priceStart) || 0,
    duration: service.duration || '3-5 Hari Kerja',
    popular: service.popular || false,
    features: service.features || ['Konsultasi Legalitas Gratis', 'Proses Cepat & Transparan'],
    requirements: service.requirements || ['KTP & NPWP Pemohon', 'Draft Dokumen Legal'],
    outputDocuments: service.outputDocuments || ['Dokumen Resmi Legalitas'],
    iconName: service.iconName || 'ShieldCheck',
  };

  if (isNew) {
    currentServices = [completeService, ...currentServices];
  } else {
    currentServices = currentServices.map((s) => (s.id === newId ? completeService : s));
  }

  localStorage.setItem('sa_consulting_services', JSON.stringify(currentServices));

  try {
    await initFirebaseAuth();
    const docRef = doc(db, 'services', newId);
    await setDoc(docRef, {
      ...completeService,
      updatedAt: Date.now(),
    });
  } catch (err) {
    console.warn('Firestore service sync error:', err);
  }

  return currentServices;
};

export const deleteService = async (id: string): Promise<ServiceItem[]> => {
  const savedServicesStr = localStorage.getItem('sa_consulting_services');
  let currentServices: ServiceItem[] = savedServicesStr ? JSON.parse(savedServicesStr) : ALL_175_SERVICES;
  currentServices = currentServices.filter((s) => s.id !== id);

  localStorage.setItem('sa_consulting_services', JSON.stringify(currentServices));

  try {
    await initFirebaseAuth();
    const docRef = doc(db, 'services', id);
    await deleteDoc(docRef);
  } catch (err) {
    console.warn('Firestore service delete error:', err);
  }

  return currentServices;
};

// CHAT LOGGING HELPER FUNCTION
export const logChatMessage = async (userName: string, message: string, sender: 'user' | 'bot' | 'system') => {
  try {
    await initFirebaseAuth();
    const logsCol = collection(db, 'chat_logs');
    await addDoc(logsCol, {
      userId: currentUser?.uid || 'anonymous',
      userName: userName || 'Guest',
      message: message,
      sender: sender,
      timestamp: serverTimestamp(),
      dateInfo: new Date().toLocaleString('id-ID'),
    });
  } catch (err) {
    console.warn('Firestore logChatMessage warning:', err);
  }
};

// GALLERY HELPER FUNCTIONS
export const fetchGalleryItems = async (): Promise<GalleryItem[]> => {
  try {
    await initFirebaseAuth();
    const galCol = collection(db, 'gallery');
    const snapshot = await getDocs(galCol);
    if (!snapshot.empty) {
      const items: GalleryItem[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        items.push({
          id: docSnap.id,
          title: d.title || 'Foto Kegiatan',
          category: d.category || 'event',
          categoryLabel: d.categoryLabel || 'Coaching Clinic & Event',
          image: d.image || d.imageUrl || 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800',
          date: d.date || 'Terbaru',
          client: d.client || 'Klien S.A. Consulting',
          location: d.location || 'Indonesia',
          description: d.description || '',
        });
      });
      localStorage.setItem('sa_consulting_gallery', JSON.stringify(items));
      return items;
    }
  } catch (err) {
    console.warn('Firestore gallery fetch warning, falling back to local storage:', err);
  }

  const localSaved = localStorage.getItem('sa_consulting_gallery');
  if (localSaved) {
    try {
      return JSON.parse(localSaved);
    } catch (e) {
      return DEFAULT_GALLERY_ITEMS;
    }
  }
  return DEFAULT_GALLERY_ITEMS;
};

export const saveGalleryItem = async (item: Partial<GalleryItem>, isNew: boolean): Promise<GalleryItem[]> => {
  const localSaved = localStorage.getItem('sa_consulting_gallery');
  let currentGallery: GalleryItem[] = localSaved ? JSON.parse(localSaved) : DEFAULT_GALLERY_ITEMS;

  const newId = item.id || `gal-${Date.now()}`;
  const completeItem: GalleryItem = {
    id: newId,
    title: item.title || 'Foto Kegiatan S.A. Consulting',
    category: item.category || 'event',
    categoryLabel: item.categoryLabel || 'Coaching Clinic & Event',
    image: item.image || 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800',
    date: item.date || new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }),
    client: item.client || 'Peserta / Klien S.A. Consulting',
    location: item.location || 'Jakarta',
    description: item.description || '',
  };

  if (isNew) {
    currentGallery = [completeItem, ...currentGallery];
  } else {
    currentGallery = currentGallery.map((g) => (g.id === newId ? completeItem : g));
  }

  localStorage.setItem('sa_consulting_gallery', JSON.stringify(currentGallery));

  try {
    await initFirebaseAuth();
    const docRef = doc(db, 'gallery', newId);
    await setDoc(docRef, {
      ...completeItem,
      updatedAt: Date.now(),
    });
  } catch (err) {
    console.warn('Firestore gallery sync error:', err);
  }

  return currentGallery;
};

export const deleteGalleryItem = async (id: string): Promise<GalleryItem[]> => {
  const localSaved = localStorage.getItem('sa_consulting_gallery');
  let currentGallery: GalleryItem[] = localSaved ? JSON.parse(localSaved) : DEFAULT_GALLERY_ITEMS;
  currentGallery = currentGallery.filter((g) => g.id !== id);

  localStorage.setItem('sa_consulting_gallery', JSON.stringify(currentGallery));

  try {
    await initFirebaseAuth();
    const docRef = doc(db, 'gallery', id);
    await deleteDoc(docRef);
  } catch (err) {
    console.warn('Firestore gallery delete error:', err);
  }

  return currentGallery;
};
