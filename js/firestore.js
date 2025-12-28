/* Lightweight Firestore helper wrapper (uses Firebase compat SDK)
   - Exposes window.firestore with simple async helpers.
   - If Firebase is not configured, operations throw a clear error.
*/

(function () {
  function ensureEnabled() {
    if (!window.firebaseEnabled || !window.firebaseEnabled()) {
      throw new Error('Firestore not configured or Firebase not initialized.');
    }
  }

  function db() {
    return firebase.firestore();
  }

  async function addDoc(collection, data) {
    ensureEnabled();
    const ref = await db().collection(collection).add(data);
    return ref.id;
  }

  async function setDoc(collection, id, data) {
    ensureEnabled();
    await db().collection(collection).doc(id).set(data);
    return id;
  }

  async function getDoc(collection, id) {
    ensureEnabled();
    const doc = await db().collection(collection).doc(id).get();
    return doc.exists ? { id: doc.id, ...doc.data() } : null;
  }

  async function getAll(collection) {
    ensureEnabled();
    const snap = await db().collection(collection).get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async function deleteDoc(collection, id) {
    ensureEnabled();
    await db().collection(collection).doc(id).delete();
  }

  // Migrate from localStorage to Firestore. keysMapping maps localStorage key => firestore collection name.
  async function migrateLocalStorageToFirestore(keysMapping = { students: 'students', teachers: 'teachers', books: 'books', attendance: 'attendance', timetable: 'timetable', users: 'users' }) {
    ensureEnabled();
    const results = {};
    for (const [localKey, collection] of Object.entries(keysMapping)) {
      const raw = localStorage.getItem(localKey);
      if (!raw) {
        results[collection] = 'no_data';
        continue;
      }
      let arr;
      try {
        arr = JSON.parse(raw);
      } catch (err) {
        results[collection] = 'invalid_json';
        continue;
      }
      const added = [];
      for (const item of arr) {
        // prefer using item.id if present, else create a new doc id
        const id = item.id || item.studentId || item.teacherId || undefined;
        if (id) {
          await db().collection(collection).doc(id.toString()).set(item);
          added.push(id.toString());
        } else {
          const r = await db().collection(collection).add(item);
          added.push(r.id);
        }
      }
      results[collection] = { addedCount: added.length, ids: added };
    }
    return results;
  }

  window.firestore = {
    addDoc,
    setDoc,
    getDoc,
    getAll,
    deleteDoc,
    migrateLocalStorageToFirestore,
    isEnabled: () => window.firebaseEnabled && window.firebaseEnabled()
  };
})();