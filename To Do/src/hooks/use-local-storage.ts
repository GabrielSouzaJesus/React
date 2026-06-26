import useLocalStorageModule from "use-local-storage";

type UseLocalStorageHook = typeof import("use-local-storage").default;

const useLocalStorageInterop = useLocalStorageModule as unknown as {
  default?: UseLocalStorageHook;
};

const useLocalStorage =
  useLocalStorageInterop.default ?? (useLocalStorageModule as unknown as UseLocalStorageHook);

export default useLocalStorage;
