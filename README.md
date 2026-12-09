# vilab-3d-frontend

Giao diện web của **ViLab 3D**: phòng thí nghiệm ảo 3D hỗ trợ dạy và học môn Khoa học tự nhiên THCS
(Vật lý, Hóa học, Sinh học).

Tác giả: **Phoebe Le**

## Hệ thống gồm

| Repo | Vai trò |
| --- | --- |
| `vilab-3d-frontend` | Giao diện React + Three.js (repo này) |
| `vilab-3d-backend` | API FastAPI, PostgreSQL + pgvector, RAG |
| `vilab-3d-assets` | File mô hình 3D `.glb` |
| `vilab-3d-llm` | Cấu hình model Qwen, script và bộ đánh giá |

## Công nghệ

React 19, Vite, TypeScript, Three.js (React Three Fiber + drei), Tailwind CSS v4, Ant Design v6,
React Router, TanStack Query, zustand.

## Chạy ở local

Cần backend chạy ở `http://localhost:8000` (xem `vilab-3d-backend`). Mọi request `/api/*` được proxy của Vite
chuyển tới backend, nên không phát sinh lỗi CORS.

```bash
cp .env.example .env
npm install
npm run dev              # http://localhost:5173
npm run dev -- --host    # mở cho điện thoại cùng Wi-Fi
```

| Lệnh | Tác dụng |
| --- | --- |
| `npm run build` | Type-check rồi build production vào `dist/` |
| `npm run typecheck` | Chỉ type-check |
| `npm run lint` | Lint bằng oxlint |
| `npm test` | Chạy unit test (vitest) cho các hàm tính toán |
| `npm run gen:api` | Sinh `src/lib/api-types.ts` từ `/openapi.json` của backend (backend phải đang chạy) |

| Biến môi trường | Mặc định | Ý nghĩa |
| --- | --- | --- |
| `VITE_API_BASE` | `/api/v1` | Địa chỉ gốc của API |
| `VITE_ASSET_URL` | `/api/assets` | Địa chỉ gốc của file 3D |

## Đường dẫn

| URL | Nội dung |
| --- | --- |
| `/` | Trang chủ với phòng thí nghiệm 3D |
| `/lab` | Danh sách bài học đã có mô hình 3D (đọc từ API) |
| `/lessons/<slug>` | Mô hình 3D của một bài, ví dụ `/lessons/9-physics-8` (thấu kính), `/lessons/8-chemistry-2` (phản ứng), `/lessons/8-biology-33` (tim) |
| `/lessons/9-physics-8?objectDistance=15&focalLength=10` | Mở mô phỏng ở đúng thông số của một bài toán (tên thông số của kịch bản) |
| `/lessons/<slug>?perf=1` | Hiện bảng đo hiệu năng trên cảnh 3D (xem mục Đo hiệu năng) |
| `/models/<đường-dẫn>` | Xem một file 3D bất kỳ, ví dụ `/models/biology/heart.glb` |

Trang bài học chọn engine theo `models_3d.engine` và kịch bản theo `models_3d.scenario` (xem `src/engines/index.tsx`).

## Đo hiệu năng

Thêm `?perf=1` vào địa chỉ trang bài học để hiện bảng đo ở góc cảnh 3D (`src/components/common/PerfMeter.tsx`):

| Số liệu | Cách đo |
| --- | --- |
| Thời gian tải cảnh | Từ lúc canvas được tạo đến khung hình đầu tiên có lệnh vẽ; với mô hình GLB là lúc mô hình hiện ra |
| FPS trung bình, FPS 1% thấp nhất | Trong 10 giây sau khi cảnh sẵn sàng; "1% thấp nhất" là FPS trung bình của 1% khung hình chậm nhất, cho biết độ giật |
| Lượt vẽ, số tam giác | `renderer.info` của three.js |
| Thiết bị, GPU, file GLB | User agent, số nhân CPU, `WEBGL_debug_renderer_info`, dung lượng và thời gian tải từng file `.glb` |

Quy trình đo cho báo cáo, làm trên từng thiết bị:

1. Mở bài với `?perf=1`. Trong 10 giây đo, thao tác như học sinh: xoay mô hình; với mô hình GLB kéo thanh tách bộ phận;
   với hoạt cảnh thì để hoạt cảnh chạy.
2. Bấm **Sao chép kết quả**, hoặc chụp màn hình khối JSON hiện bên dưới. **Đo lại FPS** để đo thêm với thao tác khác.
3. Các bài nên đo: `8-biology-33` (tim, file GLB lớn nhất), `8-biology-34`, `7-chemistry-6` (mạng tinh thể, nhiều tam giác
   nhất), `8-chemistry-2` (hoạt cảnh phản ứng), `9-physics-8`, `7-chemistry-2`.

Đo trên điện thoại:

- Cùng Wi-Fi: chạy `npm run dev -- --host`, mở `http://<IP máy tính>:5173/lessons/8-biology-33?perf=1`. Trang mở qua
  `http` nên trình duyệt chặn nút sao chép, hãy chụp màn hình khối JSON.
- Qua `https` để dùng được nút sao chép: `brew install cloudflared`, rồi `cloudflared tunnel --url http://localhost:5173`
  và mở địa chỉ `*.trycloudflare.com` được in ra (Vite đã cho phép tên miền này).

Kích thước GLB trước và sau khi nén meshopt: `npx @gltf-transform/cli copy model.glb model-uncompressed.glb` để giải nén,
`npx @gltf-transform/cli inspect model.glb` để xem số mesh, số tam giác và số đỉnh.

## Cấu trúc thư mục

```
src/
├── components/
│   ├── common/    # SceneCanvas (canvas + lớp nhãn), SceneNotice
│   ├── home/      # Các phần của trang chủ
│   ├── lab/       # Cảnh 3D trên trang chủ
│   ├── layout/    # Header, footer, logo, LabShell
│   └── viewer/    # ModelViewer
├── engines/       # 4 engine dùng chung: model, structure, simulation, timeline
├── features/      # <môn>/<gói>/<kịch bản>: kịch bản cắm vào engine (optics, mechanics, reactions…)
├── data/          # Nội dung tĩnh (môn học, lộ trình)
├── hooks/         # useLessons, useLocalizedText, usePrefersReducedMotion
├── i18n/          # khởi tạo i18next, đổi và lưu ngôn ngữ
├── locales/       # vi.ts (mặc định), en.ts: toàn bộ chữ giao diện
├── lib/           # api.ts, api-types.ts (sinh tự động), assets.ts, queryClient.ts
├── types/         # api.ts (bí danh kiểu từ API), lab.ts, subject.ts
├── pages/
├── theme/         # Theme antd
├── App.tsx        # Router
└── main.tsx
```

## Engine 3D

| Engine | Dùng cho | Kịch bản cần cung cấp |
| --- | --- | --- |
| `model` | File GLB có bộ phận (tim, phổi, tế bào…) | Không cần code, chỉ file GLB và nhãn trong YAML |
| `structure` | Nguyên tử, phân tử, mạng tinh thể, polymer | Component dùng `StructureStage` + `StructureModel` |
| `simulation` | Mô phỏng có thông số (quang học, cơ học, điện…) | `parameters`, `presets`, `getReadouts`, `timeModel`, `Scene` |
| `timeline` | Quá trình theo giai đoạn (phản ứng, nguyên phân…) | `stages`, `Scene`, tuỳ chọn `Panel`, `Details` |

Thêm một kịch bản mới:

1. Tạo thư mục `src/features/<môn>/<gói>/<kịch-bản>/` với phần tính toán là hàm thuần (kèm `*.test.ts`) và `Scene`.
2. Khai báo kịch bản trong `index.ts` của gói và chữ `vi`/`en` trong `locale.ts` của gói, dưới đúng id kịch bản.
3. Gắn vào bài học trong `vilab-3d-backend/data/curriculum/grade-*.yaml` (`engine`, `scenario`, `config`) rồi chạy
   `python -m scripts.seed_curriculum`.

`npm test` có kiểm tra mọi kịch bản đều đủ chữ cho thông số, trường hợp, kết quả, đồ thị và giai đoạn.

## Đa ngôn ngữ

Giao diện có tiếng Việt (mặc định) và tiếng Anh, chuyển bằng nút VI/EN ở thanh trên cùng; lựa chọn được lưu trong
trình duyệt.

- Chữ giao diện: thêm khóa vào `src/locales/vi.ts` và bản dịch vào `src/locales/en.ts`, rồi dùng `t('khóa')`.
  `en.ts` khai báo kiểu `Translation` của `vi.ts`, nên thiếu khóa là type-check báo lỗi.
- Nội dung từ API (tên bài, tên mô hình, nhãn bộ phận, tên chất) có dạng `{ vi, en }`; hiển thị bằng
  `useLocalizedText()`, tự lùi về tiếng Việt khi chưa có bản dịch.
- Thêm ngôn ngữ mới: tạo `src/locales/<mã>.ts`, thêm vào `LANGUAGES` trong `src/i18n/index.ts`, và bổ sung khóa
  `<mã>` cho nội dung trong backend.

Quy ước code xem `CLAUDE.md` ở thư mục workspace.
