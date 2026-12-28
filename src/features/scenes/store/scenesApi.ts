import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import { SceneData } from '@/shared/types/scene';
import { createSelector } from '@reduxjs/toolkit';
import * as backendService from '@/services/backend/backend-service';

interface ApiError {
    message: string;
}

/** Converts a backend service call to the result format expected by RTK Query. */
const toQueryResult = async <T>(request: Promise<T>): Promise<{ data: T } | { error: ApiError }> => {
    try {
        return { data: await request };
    } catch (error) {
        return { error: { message: error instanceof Error ? error.message : String(error) } };
    }
};

export const mongoDbApi = createApi({
    reducerPath: 'mongoDbApi',
    baseQuery: fakeBaseQuery<ApiError>(),
    tagTypes: ['Scenes'],
    endpoints: (builder) => ({
        getAllScenes: builder.query<backendService.BackendResponse<SceneData[]>, string>({
            queryFn: () => toQueryResult(backendService.getAllScenes()),
            providesTags: ['Scenes'],
        }),
        addNewScene: builder.mutation<backendService.BackendResponse<SceneData>, Omit<SceneData, 'id'>>({
            queryFn: (newSceneData) => toQueryResult(backendService.addScene(newSceneData)),
            invalidatesTags: ['Scenes'],
        }),
        deleteScene: builder.mutation<backendService.BackendResponse<SceneData>, string>({
            queryFn: (sceneId) => toQueryResult(backendService.deleteScene(sceneId)),
            invalidatesTags: ['Scenes'],
        }),
        updateScene: builder.mutation<backendService.BackendResponse<SceneData>, SceneData>({
            queryFn: (sceneData) => toQueryResult(backendService.updateScene(sceneData)),
            invalidatesTags: ['Scenes'],
        })
    })
});

export const selectIsGlobalLoading = createSelector(
    (state) => state[mongoDbApi.reducerPath],
    (apiState) =>
        Object.values(apiState.queries).some((query: any) => query?.status === "pending") ||
        Object.values(apiState.mutations).some((mutation: any) => mutation?.status === "pending")
);

export const {
    useGetAllScenesQuery,
    useLazyGetAllScenesQuery,
    useAddNewSceneMutation,
    useDeleteSceneMutation,
    useUpdateSceneMutation
} = mongoDbApi;