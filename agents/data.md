# Data and errors

## HTTP entrypoint

Reuse [fetchData](../src/shared/functions/api/fetchData/index.ts) for API requests. Its [implementation](../src/shared/functions/api/fetchData/core/fetchData.ts) accepts `path` and optional `acceptLanguage`, `body`, `credentials`, `method`, `query`, `readResponse` and `signal`. [IFetchDataProps](../src/shared/functions/api/fetchData/types/IFetchDataProps.ts)

- Defaults to GET. Supported method literals are DELETE, GET, PATCH, POST, PUT and QUERY. For a NestJS `QUERY` endpoint, put filters and pagination in the JSON `body`.
- Joins the configured API base URL and `path`, removing trailing slashes from the base URL and adding a leading slash to the path when needed. Pass the actual route as `path`, such as `/facts/random` for an unversioned random fact request or `/v1/...` for a versioned route. A missing or empty base URL throws an ordinary Error before fetching.
- Omits null/undefined query values, joins array values with commas and serializes other values through `URLSearchParams`.
- Passes `FormData` through so fetch sets the multipart Content-Type and boundary. Other non-null bodies are JSON-serialized with `Content-Type: application/json`. Passes the AbortSignal through to fetch.
- Pass `readResponse` when an endpoint needs to read a successful `Response` directly, such as to combine a response header with the JSON body. The default reader returns `undefined` for status 204 and parses JSON for other successful statuses. The generic supplies compile-time typing.
- Omitting `credentials` uses the fetch default (`same-origin`). Browser requests that use cookies with a different API origin need `credentials: 'include'` and compatible CORS and cookie settings.

[ENV](../src/shared/static/ENV.ts) reads `API_URL` for server requests and `NEXT_PUBLIC_API_URL` for browser requests. Both default to `http://localhost:3000` when unset. Set `NEXT_PUBLIC_API_URL` before building the web app so Next.js can inline the browser-reachable URL. When the API uses a different origin, configure API `CORS_ORIGINS` with the web app's origin for cross-origin requests and the CSRF check on writes.

Localized query hooks send the interface locale as `Accept-Language` and include it in their query keys. Raw requests accept an optional language. Use `getCollectionForEditor` or `useGetCollectionForEditor` to read both translations with a verified author session. Public and editor query keys share a collection detail prefix so invalidation covers both views.

## Error contract

Non-OK HTTP responses throw [ApiError](../src/shared/static/ApiError/index.ts), whose [class](../src/shared/static/ApiError/core/ApiError.ts) retains `code`, `details`, `status`, Error's `message` and the server's `requestId` when present.

The helper reads the API error from the `error` envelope and also accepts a flat error body. It accepts a code from [ERROR_CODES](../src/shared/static/ApiError/static/ERROR_CODES.ts) or the corresponding `HTTP_<status>` code. The message must be a string and details must be null or an object. Invalid or unreadable error bodies fall back to `INTERNAL_ERROR`, null details and the localized network error with the HTTP status. Fetch failures themselves are not converted into ApiError.

## Query cache

[QueryProvider](../src/providers/QueryProvider/core/QueryProvider.tsx) supplies one QueryClient per mounted provider, created through lazy React state in [useQueryProvider](../src/providers/QueryProvider/core/useQueryProvider.ts). QueryCache and MutationCache error handlers log failures; they do not display toast notifications.

[QUERY_DEFAULT_OPTIONS](../src/providers/QueryProvider/static/QUERY_DEFAULT_OPTIONS.ts) sets query stale time to one minute, garbage collection to ten minutes, one query retry and zero mutation retries. Reuse this provider rather than creating another cache implicitly. Product API hooks live under `src/entities/<domain>/api`.

## Shared helpers

Reuse public entrypoints under [checks](../src/shared/functions/checks) for type/nil/empty checks, [cn](../src/shared/functions/utility/cn/index.ts) for class composition, and [formatDateLabel](../src/shared/functions/format/formatDateLabel/index.ts) for displayed dates. Date formatting returns `DD.MM.YYYY` for valid dates. For missing or invalid dates, read `text.common.dateNotSpecified` from `useSharedText` and pass it as the second argument. The helper uses the current locale's catalog as its default fallback and rejects invalid calendar-date prefixes in strings.
