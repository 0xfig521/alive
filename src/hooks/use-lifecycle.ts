import { useEffect } from "react";
import { useWorldStore } from "../stores/world.store";

export function useLifecycle() {
  const lifecycleTick = useWorldStore((state) => state.lifecycleTick);

  useEffect(() => {
    const id = window.setInterval(lifecycleTick, 3_000);
    return () => window.clearInterval(id);
  }, [lifecycleTick]);
}
