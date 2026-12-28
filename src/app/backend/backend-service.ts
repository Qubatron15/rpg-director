import { SceneData } from '../store/slices/scenesListSlice';
import { SEED_SCENES } from './seed-data';

/**
 * Mock of the backend. This is the only place the app exchanges scenes data with,
 * so to use a real API again it's enough to replace the bodies of the functions below.
 *
 * The whole "database" is a JSON string kept in memory - it resets to SEED_SCENES
 * every time the app is restarted.
 */
export interface BackendResponse<T> {
  data: T;
}

const RESPONSE_DELAY_MS = 300;

let database: string = JSON.stringify(SEED_SCENES);
let lastCreatedId = 0;

const readScenes = (): SceneData[] => JSON.parse(database);

const writeScenes = (scenes: SceneData[]) => {
  database = JSON.stringify(scenes);
};

const simulateDelay = () => new Promise<void>(resolve => setTimeout(resolve, RESPONSE_DELAY_MS));

const findSceneIndex = (scenes: SceneData[], id: string): number => {
  const index = scenes.findIndex(scene => scene.id === id);
  if (index === -1) throw new Error(`Scene with id "${id}" not found`);
  return index;
};

export const getAllScenes = async (): Promise<BackendResponse<SceneData[]>> => {
  await simulateDelay();
  return { data: readScenes() };
};

export const addScene = async (newSceneData: Omit<SceneData, 'id'>): Promise<BackendResponse<SceneData>> => {
  await simulateDelay();
  const scene: SceneData = { ...newSceneData, id: `scene-${Date.now()}-${++lastCreatedId}` };
  writeScenes([...readScenes(), scene]);
  return { data: scene };
};

export const updateScene = async ({ id, ...changes }: SceneData): Promise<BackendResponse<SceneData>> => {
  await simulateDelay();
  const scenes = readScenes();
  const index = findSceneIndex(scenes, id);
  scenes[index] = { ...scenes[index], ...changes };
  writeScenes(scenes);
  return { data: scenes[index] };
};

export const deleteScene = async (id: string): Promise<BackendResponse<SceneData>> => {
  await simulateDelay();
  const scenes = readScenes();
  const [deletedScene] = scenes.splice(findSceneIndex(scenes, id), 1);
  writeScenes(scenes);
  return { data: deletedScene };
};
