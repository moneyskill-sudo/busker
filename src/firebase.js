// ─────────────────────────────────────────────────────────
// Firebase 설정 — busker 앱
// ─────────────────────────────────────────────────────────
import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  doc,
  updateDoc,
  increment,
} from "firebase/firestore";
import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged,
} from "firebase/auth";

// ── Firebase 설정값 (Firebase 콘솔에서 복사한 값)
const firebaseConfig = {
  apiKey:            "AIzaSyBtFW5ssMOyunTY4dbZ8elyb6Rw2xQms6w",
  authDomain:        "busker-542c1.firebaseapp.com",
  projectId:         "busker-542c1",
  storageBucket:     "busker-542c1.firebasestorage.app",
  messagingSenderId: "50967892233",
  appId:             "1:50967892233:web:d4f2e6ea012edca728c3d8",
  measurementId:     "G-6W1CV5NW4M",
};

// ── 초기화
const app  = initializeApp(firebaseConfig);
const db   = getFirestore(app);
const auth = getAuth(app);

// ─────────────────────────────────────────────────────────
// 인증 — 익명 로그인 (기사님 닉네임 연동 전 임시)
// ─────────────────────────────────────────────────────────
export const signInAnon = () => signInAnonymously(auth);
export const onAuthChange = (cb) => onAuthStateChanged(auth, cb);
export const getCurrentUser = () => auth.currentUser;

// ─────────────────────────────────────────────────────────
// 커뮤니티 게시글 (수다방)
// ─────────────────────────────────────────────────────────

/** 게시글 목록 실시간 구독 */
export const subscribePosts = (callback) => {
  const q = query(
    collection(db, "posts"),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snap) => {
    const posts = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(posts);
  });
};

/** 게시글 작성 */
export const addPost = async ({ content, category, anonymous, author, images = [] }) => {
  return await addDoc(collection(db, "posts"), {
    content,
    category,
    anonymous,
    author:    anonymous ? "익명" : author,
    images,
    likes:     0,
    createdAt: serverTimestamp(),
  });
};

/** 좋아요 토글 */
export const toggleLike = async (postId, liked) => {
  const ref = doc(db, "posts", postId);
  await updateDoc(ref, {
    likes: increment(liked ? -1 : 1),
  });
};

// ─────────────────────────────────────────────────────────
// 버스 평가
// ─────────────────────────────────────────────────────────

/** 평가 저장 */
export const addRating = async ({ busNo, station, star, tags, comment, userId }) => {
  return await addDoc(collection(db, "ratings"), {
    busNo,
    station,
    star,
    tags,
    comment,
    userId,
    createdAt: serverTimestamp(),
  });
};

/** 특정 버스 평균 평점 조회 */
export const getBusRatings = async (busNo) => {
  const q    = query(collection(db, "ratings"));
  const snap = await getDocs(q);
  const all  = snap.docs
    .map((d) => d.data())
    .filter((d) => d.busNo === busNo);

  if (all.length === 0) return { avg: 0, count: 0 };
  const avg = all.reduce((s, d) => s + d.star, 0) / all.length;
  return { avg: Math.round(avg * 10) / 10, count: all.length };
};

/** 내 평가 목록 구독 */
export const subscribeMyRatings = (userId, callback) => {
  const q = query(
    collection(db, "ratings"),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snap) => {
    const ratings = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .filter((d) => d.userId === userId);
    callback(ratings);
  });
};

// ─────────────────────────────────────────────────────────
// 익명 제보
// ─────────────────────────────────────────────────────────

/** 제보 저장 */
export const addReport = async ({ content, category }) => {
  return await addDoc(collection(db, "reports"), {
    content,
    category,
    createdAt: serverTimestamp(),
  });
};

/** 제보 목록 실시간 구독 */
export const subscribeReports = (callback) => {
  const q = query(
    collection(db, "reports"),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snap) => {
    const reports = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(reports);
  });
};

export { db, auth };
