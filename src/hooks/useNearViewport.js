import { useEffect, useRef, useState } from "react";

// True once the element has come close to the viewport.
const useNearViewport = (margin = "300px") => {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || near || !window.IntersectionObserver) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setNear(true),
      { rootMargin: margin }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [margin, near]);

  return [ref, near];
};

export default useNearViewport;
