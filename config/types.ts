export type StrapiEnv = {
  (key: string, defaultValue?: string | number | boolean | undefined | null): string | undefined;
  int: (key: string, defaultValue?: number) => number;
  bool: (key: string, defaultValue?: boolean) => boolean;
  array: <T = string>(key: string, defaultValue?: T[]) => T[];
};
