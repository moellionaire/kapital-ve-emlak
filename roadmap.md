# Roadmap

- [x] Dörd bölməli sayt: məzmun, kalkulyatorlar, axtarış, mənbələr (brauzerdə yoxlanıb)
- [ ] 3D Studio (/studio) – 23 dekabrda başlandı, kreditlər bitdiyi üçün 1-ci mərhələdə dayandı.
  Hazır: src/studio/types.ts (səhnə modeli), src/studio/catalog.ts (35 obyekt), zustand quraşdırılıb.
  Qalan, sıra ilə: model.ts (divar kəsikləri, sahə, günəş, animasiya nümunələnməsi, nümunə layihələr, CSV) + testlər; store.ts (undo/redo, local saxlama); scene/ (Canvas, otaq/fasad/həyət/kommersiya, obyektlər, material teksturaları, TransformControls, kamera presetləri, gəzinti, animasiya); ui/ (sol kitabxana, sağ inspector, timeline, layihə və export menyuları, kömək); /studio route (ssr: false), menyu keçidi, footer-in gizlədilməsi; brauzer yoxlaması; dərc.
