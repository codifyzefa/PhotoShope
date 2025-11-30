import { create } from "zustand";

const useEditorStore = create((set) => ({
  activeTool: "move",
  layers: [],
  setActiveTool: (tool) => set({ activeTool: tool }),
  addLayer: (name) =>
    set((state) => ({
      layers: [
        ...state.layers,
        {
          id: crypto.randomUUID(),
          name,
          visible: true,
          opacity: 1,
          blendMode: "normal"
        }
      ]
    }))
}));

export default useEditorStore;
