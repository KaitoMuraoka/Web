import type { Config } from "@react-router/dev/config";
import { getPrerenderPaths } from "./src/site/pages";
import { validateContent } from "./src/site/validate";

export default {
  // アプリのソースは src/ に置く（React Router の既定は app/）
  appDirectory: "src",
  // バックエンドを持たない静的サイトとして出力する
  ssr: false,
  // プリレンダリングするパスは作品データから自動生成する（手書きしない）。
  // 作品データに問題（slug の重複・予約語との衝突など）があれば、ここで例外を投げてビルドを失敗させる。
  async prerender() {
    validateContent();
    return getPrerenderPaths();
  },
} satisfies Config;
