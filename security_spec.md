# Security Specification — S.A. Consulting Academy

## 1. Data Invariants
1. `academy_members/{userId}` can only be created or updated by the verified owner (`request.auth.uid == userId && request.auth.token.email_verified == true`) or an authorized administrator (`isAdmin()`).
2. Members cannot self-assign elevated roles (`role` MUST be `'member'` on create and immutable on update) and cannot spoof another user's `uid` or `email`.
3. `academy_members` PII (`email`, `purchaseHistory`) cannot be listed by regular members (`allow list: if isAdmin()`).
4. `academy_courses/{courseId}` and `academy_clinics/{clinicId}` are publicly readable for the catalog, while writes (`create`, `update`, `delete`) are strictly restricted to `isAdmin()` with full schema and boundary checks.
5. `createdAt` and `updatedAt` timestamps on Academy entities must equal `request.time` (server timestamp).

## 2. Dirty Dozen Attack Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated create on `/academy_members/attacker1`.
2. Authenticated member creating `/academy_members/{otherUid}` (identity spoofing).
3. Member setting `role: "admin"` during `/academy_members/{uid}` creation (privilege escalation).
4. Member adding shadow field `isAdmin: true` on `/academy_members/{uid}` (shadow update).
5. Member updating `/academy_members/{uid}` with `uid` changed to another UID (immutable field mutation).
6. Non-admin member calling `list` on `/academy_members` (PII scraping).
7. Non-admin member updating price on `/academy_courses/course-oss-rba` to `0`.
8. Admin spoofing via unverified email (`email: 'sutansahlan20@gmail.com'`, `email_verified: false`).
9. Oversized document ID (`150` chars) or invalid characters (`foo/bar`) on `/academy_courses/{courseId}` (ID poisoning).
10. Unbounded array (`enrolledCourseIds` with 100 items) on `/academy_members/{uid}` (resource exhaustion).
11. Client-forged `updatedAt` timestamp not equal to `request.time` on `/academy_courses/{courseId}`.
12. Non-admin user creating/listing `/orders` or deleting `/articles/{articleId}`.
