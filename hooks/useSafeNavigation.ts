import { useRouter } from "expo-router";
import { useCallback, useRef } from "react";

/**
 * useSafeNavigation Hook
 * * Provides throttled navigation utilities to prevent common UI issues such as
 * "double-tap" navigation, which can push the same screen multiple times onto the stack.
 *
 * @returns {Object} Navigation utilities:
 * - `safePush`: Navigates to a route by pushing it to the stack with a 1s interaction lock.
 * - `safeReplace`: Replaces the current route in the stack with a 1s interaction lock.
 *
 * @description
 * This hook utilizes a `useRef` based locking mechanism. When a navigation action
 * is triggered, `isNavigating` is set to `true`, blocking any subsequent calls
 * for 1000ms. This is essential for preventing duplicate screens in Expo Router.
 *
 * @example
 * const { safePush, safeReplace } = useSafeNavigation();
 * // Prevent double-pushing a details screen
 * <TouchableOpacity onPress={() => safePush("/details", { id: 1 })}>...</TouchableOpacity>
 * // Replace route after authentication
 * const onLogin = () => safeReplace("/home");
 */
export const useSafeNavigation = () => {
  const router = useRouter();
  const isNavigating = useRef(false);

  const safePush = useCallback(
    (pathname: string, params?: Record<string, any>) => {
      console.log(
        "pathname: " + pathname + " params:" + JSON.stringify(params),
      );
      if (isNavigating.current) return;
      isNavigating.current = true;

      router.push({ pathname: pathname as any, params });

      setTimeout(() => (isNavigating.current = false), 1000);
    },
    [router],
  );

  const safeReplace = useCallback(
    (pathname: string, params?: Record<string, any>) => {
      console.log(
        "pathname: " + pathname + " params:" + JSON.stringify(params),
      );
      if (isNavigating.current) return;
      isNavigating.current = true;

      if (router.canGoBack()) {
        router.dismissAll();
      }

      router.replace({ pathname: pathname as any, params });

      setTimeout(() => (isNavigating.current = false), 1000);
    },
    [router],
  );

  return { safePush, safeReplace };
};
