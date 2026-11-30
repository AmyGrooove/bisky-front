type TTextParameters = Readonly<
  Record<string, Readonly<Record<string, 'string' | 'number'>>>
>

type TTextValues<TParameters> = {
  [TKey in keyof TParameters]: TParameters[TKey] extends 'number'
    ? number
    : string
}

export type { TTextParameters, TTextValues }
