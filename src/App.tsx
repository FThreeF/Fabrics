import { AppRouter } from "./providers/AppRouter";
import { cn } from "./utils/cn";

export function App() {
  return (
    <div
      className={cn(`
        flex flex-col 
        w-screen h-screen
      `)}
    >
      <AppRouter />
    </div>
  );
}
