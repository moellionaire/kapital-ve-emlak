# Roadmap

- [x] Dörd bölməli sayt: məzmun, kalkulyatorlar, axtarış, mənbələr (brauzerdə yoxlanıb)
- [x] 3D Studio (/studio) – ilk işlək mərhələ GitHub feature branch-də hazırlanır; interaktiv 3D səhnə, kitabxana, obyekt transformasiyası, material rəngləri, kamera presetləri, avtomatik lokal saxlama və JSON/PNG ixracı əlavə edilib. Brauzer build və vizual yoxlama hələ tamamlanmayıb.
  Hazır: src/studio/types.ts (səhnə modeli), src/studio/catalog.ts (35 obyekt), zustand quraşdırılıb.
  Qalan, sıra ilə: model.ts (divar kəsikləri, sahə, günəş, animasiya nümunələnməsi, nümunə layihələr, CSV) + testlər; store.ts (undo/redo, local saxlama); scene/ (Canvas, otaq/fasad/həyət/kommersiya, obyektlər, material teksturaları, TransformControls, kamera presetləri, gəzinti, animasiya); ui/ (sol kitabxana, sağ inspector, timeline, layihə və export menyuları, kömək); /studio route (ssr: false), menyu keçidi, footer-in gizlədilməsi; brauzer yoxlaması; dərc.
