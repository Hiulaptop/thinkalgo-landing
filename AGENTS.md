# AGENTS.md — Luật làm việc cho agent

Đọc toàn bộ file này **trước khi làm bất kỳ việc gì**. Đọc thêm [`design.md`](./design.md) trước khi đụng tới UI.

## 0. Thông tin repo

| Mục | Giá trị |
| --- | --- |
| Dự án | `thinkalgo-landing` — landing page theo phong cách Scroll-Storytelling |
| Repo | `hiulaptop/thinkalgo-landing` |
| Framework | Next.js `15.5.28` (App Router, Turbopack dev), React `19`, TypeScript `6` |
| Styling | Tailwind CSS `4` (`@tailwindcss/postcss`) |
| Animation / scroll | GSAP `3.15`, Lenis `1.3` |
| Đồ hoạ / hiệu ứng | PixiJS `8.22`, Vanta.js `0.5.24` (+ Three.js `0.186`), Matter.js `0.20`, tsParticles `4.4` (`@tsparticles/react`, `@tsparticles/slim`, `@tsparticles/engine`) |
| Spec-driven | OpenSpec (`@fission-ai/openspec` 1.14, schema `spec-driven`) |
| Node / npm | Node 22, npm 10 |
| Cấu trúc | `src/app` (routes), `openspec/` (specs + changes), `.claude/` (OpenSpec skills/commands) |

Lệnh: `npm run dev` · `npm run build` · `npm run lint` · `npm run typecheck`.

> Version ở trên là version đã cài tại thời điểm khởi tạo. Nguồn thật là `package.json` / `package-lock.json`. Nếu lệch, cập nhật bảng này trong cùng commit.
> Lưu ý: `vanta` chưa khai báo peer dependency cho `three` — cần xác nhận phiên bản `three` tương thích với tài liệu chính thống trước khi dùng. Vanta, tsParticles, PixiJS, Matter.js, GSAP chạy phía client: bọc trong client component, khởi tạo trong `useEffect`/`gsap.context`/`useGSAP`-style và **dọn dẹp khi unmount**.

## 1. Mọi kiến thức của agent đều có thể sai

Kiến thức có sẵn trong đầu agent (API, version, cú pháp, flag CLI, hành vi thư viện) **coi như sai cho tới khi được xác nhận**.

- Trước khi viết code dùng thư viện/framework, **tra tài liệu chính thống** (docs chính thức, repo GitHub chính thức, changelog, npm registry).
- **Ưu tiên Context7** (MCP `context7`: `resolve-library-id` → `query-docs`) để lấy docs đúng version. Nếu Context7 không dùng được, dùng web search/fetch tới nguồn chính thức; không được đoán.
- Kiểm tra version thực tế trong `package.json` rồi tra docs **đúng version đó** (Next 15 ≠ 16, tsParticles v4 ≠ v2/v3, PixiJS v8 ≠ v7, React 19).
- Ghi nguồn đã dùng (URL hoặc library id) vào `design.md`/`proposal.md`/`design` của change khi quyết định kỹ thuật dựa vào đó.
- Không tìm được nguồn xác nhận → nói rõ là chưa xác nhận, không bịa.

## 2. Spec-driven bằng OpenSpec (bắt buộc)

Mọi thay đổi **lớn** hoặc **liên quan tới schema/cấu trúc dữ liệu/contract** (data model, API, props contract công khai của section, cấu hình animation timeline dùng chung, route, CMS/content schema) phải đi theo OpenSpec:

1. `/opsx:propose "<ý tưởng>"` (hoặc `openspec new change <tên>`) → tạo `proposal.md`, `design.md`, `tasks.md`, delta specs trong `openspec/changes/<tên>/`.
2. **Dừng và chờ người dùng approve** proposal/spec. Chưa approve = **không viết code triển khai**.
3. `/opsx:apply` để triển khai đúng theo `tasks.md`; tick task khi xong.
4. `/opsx:archive` sau khi xong để gộp delta vào `openspec/specs/`.

Thay đổi nhỏ (typo, chỉnh style cục bộ không đổi hành vi/contract) không cần change, nhưng nếu nghi ngờ thì coi là lớn.
Mọi thay đổi trong lúc triển khai làm lệch spec → cập nhật spec và xin approve lại.

## 3. UI: vẽ trước, làm đúng như đã vẽ

Với mọi thay đổi có UI (section mới, đổi layout, đổi animation đáng kể):

1. **Vẽ trước** (wireframe/mockup: ASCII/Mermaid trong `design.md` của change, SVG/HTML tĩnh, hoặc Figma nếu có) gồm: bố cục, nội dung từng beat của cuộn, trạng thái đầu/giữa/cuối của animation, responsive (mobile/desktop).
2. Trình bày bản vẽ cho người dùng và **chờ approve**.
3. Triển khai **chính xác** theo bản vẽ đã approve — không tự thêm/bớt/đổi khoảng cách, màu, copy, thứ tự, hiệu ứng. Muốn đổi → vẽ lại, xin approve lại.
4. Sau khi làm, đối chiếu kết quả với bản vẽ (chụp screenshot bằng Playwright/Chromium có sẵn nếu cần) và báo lệch nếu có.

## 4. Commit convention

Dùng [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <mô tả ngắn, thể mệnh lệnh, không chấm cuối>

[body: vì sao, không chỉ cái gì]

[footer: BREAKING CHANGE: ..., Refs: ...]
```

- `type`: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- `scope` gợi ý: `hero`, `story`, `scroll`, `fx`, `openspec`, `deps`, `config`.
- Mỗi commit một thay đổi logic; không gộp việc không liên quan.
- Chỉ commit khi người dùng yêu cầu. Chỉ push lên nhánh được chỉ định. Không tạo PR nếu không được yêu cầu.

## 5. Test: không tự ý viết

- **Không** tự ý viết test. Không tạo file `*.test.*` / `*.spec.*` để kiểm thử từng tính năng vừa làm.
- Chỉ viết test khi người dùng **yêu cầu**, hoặc agent **đề xuất và được duyệt**.
- Khi đề xuất: trình bày **đầy đủ kịch bản test** (phạm vi, các case chính/biên, dữ liệu, kết quả mong đợi, công cụ), chờ approve, rồi mới viết và chạy theo kịch bản đó.
- Kiểm tra thủ công/tự động tối thiểu (`npm run typecheck`, `npm run lint`, `npm run build`) vẫn nên chạy trước khi báo xong.

## 6. Phong cách & phạm vi

- Landing page theo `design.md` (Scroll-Storytelling). Mọi section phải phục vụ mạch kể chuyện.
- Làm đúng yêu cầu, không mở rộng phạm vi. Tôn trọng `prefers-reduced-motion`, hiệu năng (tránh layout thrash, dọn ticker/WebGL/canvas) và accessibility.
- Báo cáo trung thực: việc nào chưa làm/chưa xác nhận thì nói rõ.
