import { useQuery } from '@tanstack/react-query'
import { useContext } from 'react'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { TEXT_LOCALE_CONTEXT } from '@shared/hooks/useText'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'
import { isNil } from '@shared/functions/checks/isNil'
import { isObject } from '@shared/functions/checks/isObject'

import { COLLECTION_VERSION_HEADER } from '../static/COLLECTION_VERSION_HEADER'
import type {
  ICollectionResponse,
  TCollectionEditorResponse,
} from '../types/ICollectionResponse'

const readCollection = async <TResponse extends { version: number }>(
  collectionId: string,
  options: { signal?: AbortSignal; view?: 'editor'; acceptLanguage?: string },
) => {
  const { acceptLanguage, signal, view } = options

  if (!isMongoObjectId(collectionId)) {
    throw new Error(getEntitiesText().apiErrors.invalidCollectionId)
  }

  const collection = await fetchData<TResponse>({
    acceptLanguage,
    credentials: 'include',
    path: `/collections/${collectionId}`,
    query: { view },
    signal,
    readResponse: async (response) => {
      const { headers } = response
      const versionHeader = headers.get(COLLECTION_VERSION_HEADER)

      if (isNil(versionHeader) || !/^\d+$/.test(versionHeader)) {
        throw new Error(getEntitiesText().apiErrors.invalidCollectionVersion)
      }

      const version = Number(versionHeader)

      if (!Number.isSafeInteger(version)) {
        throw new Error(getEntitiesText().apiErrors.invalidCollectionVersion)
      }

      const body = (await response.json()) as Omit<TResponse, 'version'>

      if (!isObject(body)) {
        throw new Error(getEntitiesText().apiErrors.invalidCollectionResponse)
      }

      return { ...body, version } as TResponse
    },
  })

  if (isNil(collection)) {
    throw new Error(getEntitiesText().apiErrors.emptyCollectionResponse)
  }

  return collection
}

const getCollection = (
  collectionId: string,
  signal?: AbortSignal,
  acceptLanguage?: string,
) => {
  return readCollection<ICollectionResponse>(collectionId, {
    signal,
    acceptLanguage,
  })
}

const getCollectionForEditor = (collectionId: string, signal?: AbortSignal) =>
  readCollection<TCollectionEditorResponse>(collectionId, {
    signal,
    view: 'editor',
  })

const useGetCollection = (collectionId: string) => {
  const locale = useContext(TEXT_LOCALE_CONTEXT)
  return useQuery({
    gcTime: 0,
    queryKey: QUERY_KEYS.collection.detail(collectionId, locale),
    queryFn: (context) => {
      const { signal } = context

      return getCollection(collectionId, signal, locale)
    },
    staleTime: 0,
  })
}

const useGetCollectionForEditor = (collectionId: string) => {
  return useQuery({
    gcTime: 0,
    queryKey: QUERY_KEYS.collection.editorDetail(collectionId),
    queryFn: (context) => {
      const { signal } = context

      return getCollectionForEditor(collectionId, signal)
    },
    staleTime: 0,
  })
}

export {
  getCollection,
  getCollectionForEditor,
  useGetCollection,
  useGetCollectionForEditor,
}
