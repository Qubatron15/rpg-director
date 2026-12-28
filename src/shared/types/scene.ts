export interface SceneData {
  id: string;
  name: string;
  description?: string;
  soundtrack?: string;
  checklist?: SceneChecklistItemData[]
  image?: Base64URLString;
}

export interface SceneChecklistItemData {
  name: string;
  checked: boolean;
}
