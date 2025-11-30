// src/pages/PhotoEditor.jsx
import React, { useState, useRef } from "react";

export default function PhotoEditor() {
  const previewRef = useRef(null);
  const dragStateRef = useRef(null);
  const headerFileInputRef = useRef(null);

  // Canvas / workspace
  const [zoomLevel, setZoomLevel] = useState(1);
  const [currentTool, setCurrentTool] = useState("move"); // move | select | text | rect | eyedropper | crop

  // Base image
  const [baseImage, setBaseImage] = useState(null);

  // Flip states
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);

  // Adjustments (applied via CSS filters)
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [grayscale, setGrayscale] = useState(0);
  const [hue, setHue] = useState(0);
  const [blur, setBlur] = useState(0);
  const [sepia, setSepia] = useState(0);
  const [invert, setInvert] = useState(0);

  // Canvas appearance
  const [canvasBgColor, setCanvasBgColor] = useState("#020617"); // slate-950
  const [showGrid, setShowGrid] = useState(false);

  // Panels
  const [activePanel, setActivePanel] = useState("assets"); // assets | adjustments

  // Text & shape layers
  const [textLayers, setTextLayers] = useState([]);
  const [shapeLayers, setShapeLayers] = useState([]);

  const [selectedTextLayer, setSelectedTextLayer] = useState(null);
  const [selectedShapeLayer, setSelectedShapeLayer] = useState(null);

  const [isDragging, setIsDragging] = useState(false);

  // Top menu
  const [activeMenu, setActiveMenu] = useState(null);

  const FONT_FAMILIES = [
    "Arial",
    "Inter",
    "Roboto",
    "Poppins",
    "Montserrat",
    "Georgia",
    "Times New Roman",
    "Courier New",
  ];

  // Helpers
  const clearSelection = () => {
    setSelectedTextLayer(null);
    setSelectedShapeLayer(null);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setBaseImage(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleNewDocument = () => {
    setBaseImage(null);
    setTextLayers([]);
    setShapeLayers([]);
    clearSelection();
    handleResetAdjustments();
    setZoomLevel(1);
    setCurrentTool("move");
    setFlipH(false);
    setFlipV(false);
    setCanvasBgColor("#020617");
  };

  const handleClearLayers = () => {
    setTextLayers([]);
    setShapeLayers([]);
    clearSelection();
  };

  // Canvas click for creating new elements
  const handlePreviewMouseDown = (e) => {
    const rect = previewRef.current?.getBoundingClientRect();
    if (!rect) return;

    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // If clicking empty area with selection tool → clear selection
    if (currentTool === "select" || currentTool === "move") {
      clearSelection();
      return;
    }

    if (currentTool === "text") {
      const newLayer = {
        id: `text-${Date.now()}`,
        text: "New Text",
        x: clickX,
        y: clickY,
        fontSize: 24,
        fontWeight: "normal",
        fontFamily: "Arial",
        color: "#ffffff",
        rotation: 0,
        opacity: 1,
        visible: true,
        locked: false,
      };
      setTextLayers((prev) => [...prev, newLayer]);
      setSelectedTextLayer(newLayer.id);
      setSelectedShapeLayer(null);
      setCurrentTool("move"); // switch to move after placing
    }

    if (currentTool === "rect") {
      const newShape = {
        id: `shape-${Date.now()}`,
        x: clickX,
        y: clickY,
        width: 120,
        height: 80,
        borderColor: "#ffffff",
        fillColor: "rgba(255,255,255,0.1)",
        borderWidth: 1,
        opacity: 1,
        radius: 6,
        visible: true,
        locked: false,
      };
      setShapeLayers((prev) => [...prev, newShape]);
      setSelectedShapeLayer(newShape.id);
      setSelectedTextLayer(null);
      setCurrentTool("move");
    }
  };

  // Layer dragging
  const startDraggingLayer = (e, layer, type) => {
    e.stopPropagation();
    if (layer.locked) return;
    const rect = previewRef.current?.getBoundingClientRect();
    if (!rect) return;

    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    dragStateRef.current = {
      type, // "text" | "shape"
      id: layer.id,
      offsetX: layer.x - clickX,
      offsetY: layer.y - clickY,
    };

    setIsDragging(true);

    if (type === "text") {
      setSelectedTextLayer(layer.id);
      setSelectedShapeLayer(null);
    } else {
      setSelectedShapeLayer(layer.id);
      setSelectedTextLayer(null);
    }
  };

  const handlePreviewMouseMove = (e) => {
    if (!isDragging || !dragStateRef.current) return;
    const rect = previewRef.current?.getBoundingClientRect();
    if (!rect) return;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const { type, id, offsetX, offsetY } = dragStateRef.current;
    const newX = mouseX + offsetX;
    const newY = mouseY + offsetY;

    if (type === "text") {
      setTextLayers((prev) =>
        prev.map((l) => (l.id === id ? { ...l, x: newX, y: newY } : l))
      );
    } else {
      setShapeLayers((prev) =>
        prev.map((s) => (s.id === id ? { ...s, x: newX, y: newY } : s))
      );
    }
  };

  const handlePreviewMouseUp = () => {
    setIsDragging(false);
    dragStateRef.current = null;
  };

  // Text layer updates
  const updateTextLayer = (layerId, updates) => {
    setTextLayers((prev) =>
      prev.map((layer) =>
        layer.id === layerId ? { ...layer, ...updates } : layer
      )
    );
  };

  const deleteTextLayer = (layerId) => {
    setTextLayers((prev) => prev.filter((l) => l.id !== layerId));
    if (selectedTextLayer === layerId) setSelectedTextLayer(null);
  };

  // Shape layer updates
  const updateShapeLayer = (layerId, updates) => {
    setShapeLayers((prev) =>
      prev.map((layer) =>
        layer.id === layerId ? { ...layer, ...updates } : layer
      )
    );
  };

  const deleteShapeLayer = (layerId) => {
    setShapeLayers((prev) => prev.filter((l) => l.id !== layerId));
    if (selectedShapeLayer === layerId) setSelectedShapeLayer(null);
  };

  const handleResetAdjustments = () => {
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    setGrayscale(0);
    setHue(0);
    setBlur(0);
    setSepia(0);
    setInvert(0);
  };

  const handleZoomChange = (delta) => {
    setZoomLevel((prev) => {
      const next = Math.min(4, Math.max(0.25, prev + delta));
      return parseFloat(next.toFixed(2));
    });
  };

  const selectedText = textLayers.find((l) => l.id === selectedTextLayer);
  const selectedShape = shapeLayers.find((l) => l.id === selectedShapeLayer);

  // 🔹 Helper: load image from data URL / URL
  const loadImage = (src) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });

  // 🔹 Helper: draw rounded rect on canvas
  const drawRoundedRect = (ctx, x, y, width, height, radius) => {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + r);
    ctx.lineTo(x + width, y + height - r);
    ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    ctx.lineTo(x + r, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  // 🔹 Advanced presets / tools
  const applyPreset = (preset) => {
    switch (preset) {
      case "auto":
        setBrightness(110);
        setContrast(115);
        setSaturation(120);
        setGrayscale(0);
        setHue(0);
        setBlur(0);
        setSepia(0);
        setInvert(0);
        break;
      case "bw":
        setBrightness(100);
        setContrast(115);
        setSaturation(0);
        setGrayscale(100);
        setHue(0);
        setBlur(0);
        setSepia(0);
        setInvert(0);
        break;
      case "warm":
        setBrightness(105);
        setContrast(110);
        setSaturation(120);
        setGrayscale(0);
        setHue(-15);
        setBlur(0);
        setSepia(10);
        setInvert(0);
        break;
      case "cool":
        setBrightness(100);
        setContrast(110);
        setSaturation(110);
        setGrayscale(0);
        setHue(200);
        setBlur(0);
        setSepia(0);
        setInvert(0);
        break;
      case "cinematic":
        setBrightness(95);
        setContrast(125);
        setSaturation(115);
        setGrayscale(0);
        setHue(-10);
        setBlur(0.7);
        setSepia(20);
        setInvert(0);
        break;
      case "vintage":
        setBrightness(105);
        setContrast(110);
        setSaturation(110);
        setGrayscale(0);
        setHue(-5);
        setBlur(0.4);
        setSepia(35);
        setInvert(0);
        break;
      case "matte":
        setBrightness(108);
        setContrast(90);
        setSaturation(105);
        setGrayscale(0);
        setHue(0);
        setBlur(0.5);
        setSepia(15);
        setInvert(0);
        break;
      case "pastel":
        setBrightness(115);
        setContrast(90);
        setSaturation(95);
        setGrayscale(0);
        setHue(10);
        setBlur(0.2);
        setSepia(10);
        setInvert(0);
        break;
      default:
        break;
    }
  };

  // 🔹 EXPORT: render current composition to canvas and download PNG
  const handleExport = async () => {
    try {
      if (!previewRef.current) return;
      const rect = previewRef.current.getBoundingClientRect();

      const canvas = document.createElement("canvas");
      canvas.width = rect.width;
      canvas.height = rect.height;
      const ctx = canvas.getContext("2d");

      // Background
      ctx.fillStyle = canvasBgColor || "#020617";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw base image with filters if exists
      if (baseImage) {
        const img = await loadImage(baseImage);

        // Fit image into canvas while preserving aspect ratio
        const scale = Math.min(
          canvas.width / img.width,
          canvas.height / img.height
        );
        const drawWidth = img.width * scale;
        const drawHeight = img.height * scale;
        const offsetX = (canvas.width - drawWidth) / 2;
        const offsetY = (canvas.height - drawHeight) / 2;

        // Apply same filters as preview
        ctx.save();
        ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) grayscale(${grayscale}%) hue-rotate(${hue}deg) blur(${blur}px) sepia(${sepia}%) invert(${invert}%)`;

        // Flip transforms
        ctx.translate(
          flipH ? canvas.width : 0,
          flipV ? canvas.height : 0
        );
        ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);

        // When flipped, offsets need to be mirrored
        const drawX = flipH ? canvas.width - offsetX - drawWidth : offsetX;
        const drawY = flipV ? canvas.height - offsetY - drawHeight : offsetY;

        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
        ctx.restore();
      }

      // Draw shapes (in creation order)
      shapeLayers
        .filter((layer) => layer.visible !== false)
        .forEach((layer) => {
          const x = layer.x - layer.width / 2;
          const y = layer.y - layer.height / 2;

          ctx.save();
          ctx.globalAlpha = layer.opacity ?? 1;
          drawRoundedRect(ctx, x, y, layer.width, layer.height, layer.radius);
          if (layer.fillColor) {
            ctx.fillStyle = layer.fillColor;
            ctx.fill();
          }
          if (layer.borderWidth > 0) {
            ctx.strokeStyle = layer.borderColor || "#ffffff";
            ctx.lineWidth = layer.borderWidth;
            ctx.stroke();
          }
          ctx.restore();
        });

      // Draw text layers
      textLayers
        .filter((layer) => layer.visible !== false)
        .forEach((layer) => {
          ctx.save();
          ctx.translate(layer.x, layer.y);
          ctx.rotate((layer.rotation * Math.PI) / 180);
          ctx.globalAlpha = layer.opacity ?? 1;
          ctx.fillStyle = layer.color || "#ffffff";
          ctx.font = `${layer.fontWeight || "normal"} ${
            layer.fontSize || 24
          }px ${layer.fontFamily || "Arial"}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(layer.text || "", 0, 0);
          ctx.restore();
        });

      // Download PNG
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "dw-photo-editor.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("Export failed:", err);
      alert("Export failed. Check console for details.");
    }
  };

  const filterString = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) grayscale(${grayscale}%) hue-rotate(${hue}deg) blur(${blur}px) sepia(${sepia}%) invert(${invert}%)`;

  // Flip transform for preview image only
  const flipTransform = `scaleX(${flipH ? -1 : 1}) scaleY(${flipV ? -1 : 1})`;

  return (
    <div className="flex flex-col w-full h-[calc(100vh-80px)] bg-slate-950 text-slate-50 text-[11px]">
      {/* Hidden header file input */}
      <input
        ref={headerFileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageUpload}
      />

      {/* Top Menu Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-3 py-1">
        <div className="flex items-center gap-4 text-xs">
          <span className="font-semibold">Photo Editor</span>

          {/* File */}
          <div className="relative">
            <button
              className="hover:text-indigo-300"
              onClick={() =>
                setActiveMenu(activeMenu === "file" ? null : "file")
              }
            >
              File
            </button>
            {activeMenu === "file" && (
              <div className="absolute left-0 top-full mt-1 bg-slate-900 border border-slate-700 rounded shadow-lg z-30 min-w-[140px]">
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    handleNewDocument();
                    setActiveMenu(null);
                  }}
                >
                  New
                </button>
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    headerFileInputRef.current?.click();
                    setActiveMenu(null);
                  }}
                >
                  Open Image…
                </button>
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    handleExport();
                    setActiveMenu(null);
                  }}
                >
                  Export PNG
                </button>
              </div>
            )}
          </div>

          {/* Edit */}
          <div className="relative">
            <button
              className="hover:text-indigo-300"
              onClick={() =>
                setActiveMenu(activeMenu === "edit" ? null : "edit")
              }
            >
              Edit
            </button>
            {activeMenu === "edit" && (
              <div className="absolute left-0 top-full mt-1 bg-slate-900 border border-slate-700 rounded shadow-lg z-30 min-w-[160px]">
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    handleResetAdjustments();
                    setActiveMenu(null);
                  }}
                >
                  Reset Adjustments
                </button>
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    handleClearLayers();
                    setActiveMenu(null);
                  }}
                >
                  Clear Layers
                </button>
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    handleNewDocument();
                    setActiveMenu(null);
                  }}
                >
                  Reset Canvas
                </button>
              </div>
            )}
          </div>

          {/* Image */}
          <div className="relative">
            <button
              className="hover:text-indigo-300"
              onClick={() =>
                setActiveMenu(activeMenu === "image" ? null : "image")
              }
            >
              Image
            </button>
            {activeMenu === "image" && (
              <div className="absolute left-0 top-full mt-1 bg-slate-900 border border-slate-700 rounded shadow-lg z-30 min-w-[170px]">
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    applyPreset("auto");
                    setActiveMenu(null);
                  }}
                >
                  Auto Enhance
                </button>
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    applyPreset("bw");
                    setActiveMenu(null);
                  }}
                >
                  Black &amp; White
                </button>
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    setFlipH((v) => !v);
                    setActiveMenu(null);
                  }}
                >
                  Flip Horizontal
                </button>
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    setFlipV((v) => !v);
                    setActiveMenu(null);
                  }}
                >
                  Flip Vertical
                </button>
              </div>
            )}
          </div>

          <button className="hover:text-indigo-300">Layer</button>
          <button className="hover:text-indigo-300">Select</button>

          {/* Filter menu */}
          <div className="relative">
            <button
              className="hover:text-indigo-300"
              onClick={() =>
                setActiveMenu(activeMenu === "filter" ? null : "filter")
              }
            >
              Filter
            </button>
            {activeMenu === "filter" && (
              <div className="absolute left-0 top-full mt-1 bg-slate-900 border border-slate-700 rounded shadow-lg z-30 min-w-[170px]">
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    applyPreset("warm");
                    setActiveMenu(null);
                  }}
                >
                  Warm Look
                </button>
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    applyPreset("cool");
                    setActiveMenu(null);
                  }}
                >
                  Cool Look
                </button>
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    applyPreset("cinematic");
                    setActiveMenu(null);
                  }}
                >
                  Cinematic
                </button>
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    applyPreset("vintage");
                    setActiveMenu(null);
                  }}
                >
                  Vintage
                </button>
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    applyPreset("matte");
                    setActiveMenu(null);
                  }}
                >
                  Matte
                </button>
                <button
                  className="w-full text-left px-3 py-1 hover:bg-slate-800"
                  onClick={() => {
                    applyPreset("pastel");
                    setActiveMenu(null);
                  }}
                >
                  Pastel
                </button>
              </div>
            )}
          </div>

          <button className="hover:text-indigo-300">View</button>
          <button className="hover:text-indigo-300">Help</button>
        </div>

        <div className="flex items-center gap-3 text-slate-400 text-xs">
          <span>{baseImage ? "Edited Document" : "Untitled Document"}</span>
        </div>
      </div>

      {/* Toolbar + Zoom */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2 text-[10px]">
          <span className="uppercase tracking-wide text-slate-400 mr-1">
            Tools
          </span>
          <button
            onClick={() => setCurrentTool("move")}
            className={`h-7 px-3 rounded-md ${
              currentTool === "move"
                ? "bg-indigo-600 text-white"
                : "bg-slate-800 hover:bg-slate-700 text-slate-300"
            }`}
          >
            Move
          </button>
          <button
            onClick={() => setCurrentTool("select")}
            className={`h-7 px-3 rounded-md ${
              currentTool === "select"
                ? "bg-indigo-600 text-white"
                : "bg-slate-800 hover:bg-slate-700 text-slate-300"
            }`}
          >
            Select
          </button>
          <button
            onClick={() => setCurrentTool("text")}
            className={`h-7 px-3 rounded-md ${
              currentTool === "text"
                ? "bg-indigo-600 text-white"
                : "bg-slate-800 hover:bg-slate-700 text-slate-300"
            }`}
          >
            Text
          </button>
          <button
            onClick={() => setCurrentTool("rect")}
            className={`h-7 px-3 rounded-md ${
              currentTool === "rect"
                ? "bg-indigo-600 text-white"
                : "bg-slate-800 hover:bg-slate-700 text-slate-300"
            }`}
          >
            Rectangle
          </button>
          <button
            onClick={() => setCurrentTool("eyedropper")}
            className={`h-7 px-3 rounded-md ${
              currentTool === "eyedropper"
                ? "bg-indigo-600 text-white"
                : "bg-slate-800 hover:bg-slate-700 text-slate-300"
            }`}
          >
            Eyedropper (demo)
          </button>
          <button
            onClick={() => setCurrentTool("crop")}
            className={`h-7 px-3 rounded-md ${
              currentTool === "crop"
                ? "bg-indigo-600 text-white"
                : "bg-slate-800 hover:bg-slate-700 text-slate-300"
            }`}
          >
            Crop (coming)
          </button>
        </div>

        <div className="flex items-center gap-3 text-[10px]">
          <div className="flex items-center gap-1">
            <span className="text-slate-400">Grid</span>
            <input
              type="checkbox"
              checked={showGrid}
              onChange={(e) => setShowGrid(e.target.checked)}
            />
          </div>
          <div className="flex items-center gap-1">
            <span className="text-slate-400">Canvas</span>
            <input
              type="color"
              value={canvasBgColor}
              onChange={(e) => setCanvasBgColor(e.target.value)}
              className="w-6 h-6 border border-slate-700 rounded cursor-pointer"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleZoomChange(-0.1)}
              className="h-7 px-2 rounded-md bg-slate-800 hover:bg-slate-700"
            >
              −
            </button>
            <span className="text-slate-400 min-w-[50px] text-center text-xs">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => handleZoomChange(0.1)}
              className="h-7 px-2 rounded-md bg-slate-800 hover:bg-slate-700"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Assets & Adjustments */}
        <aside className="w-64 border-r border-slate-800 bg-slate-950 flex flex-col">
          <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-900">
            <button
              onClick={() => setActivePanel("assets")}
              className={`flex-1 px-3 py-2 text-[10px] uppercase tracking-wide ${
                activePanel === "assets"
                  ? "bg-slate-800 text-indigo-300"
                  : "text-slate-400 hover:text-slate-300"
              }`}
            >
              Assets
            </button>
            <button
              onClick={() => setActivePanel("adjustments")}
              className={`flex-1 px-3 py-2 text-[10px] uppercase tracking-wide ${
                activePanel === "adjustments"
                  ? "bg-slate-800 text-indigo-300"
                  : "text-slate-400 hover:text-slate-300"
              }`}
            >
              Adjustments
            </button>
          </div>

          <div className="flex-1 overflow-auto px-2 py-2">
            {activePanel === "assets" && (
              <div className="space-y-3 text-[10px]">
                <div className="space-y-1">
                  <div className="text-slate-400 uppercase tracking-wide">
                    Import
                  </div>
                  <label className="block">
                    <div className="w-full p-2 bg-slate-900 hover:bg-slate-800 rounded border border-slate-800 hover:border-indigo-500 cursor-pointer text-center">
                      Upload Image
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                  </label>
                </div>

                <div className="space-y-1">
                  <div className="text-slate-400 uppercase tracking-wide">
                    Quick Backgrounds
                  </div>
                  <div className="space-y-1">
                    <button
                      onClick={() =>
                        setBaseImage(
                          "https://picsum.photos/seed/photo-editor/800/600"
                        )
                      }
                      className="w-full p-2 text-left bg-slate-900 hover:bg-slate-800 rounded border border-slate-800 hover:border-slate-600 text-slate-300"
                    >
                      Random Photo
                    </button>
                    <button
                      onClick={() => setBaseImage(null)}
                      className="w-full p-2 text-left bg-slate-900 hover:bg-slate-800 rounded border border-slate-800 hover:border-slate-600 text-slate-300"
                    >
                      Solid Background Only
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activePanel === "adjustments" && (
              <div className="space-y-3 text-[10px]">
                <div className="text-slate-400 uppercase tracking-wide mb-1">
                  Global Adjustments
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">
                    Brightness ({brightness}%)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={brightness}
                    onChange={(e) => setBrightness(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">
                    Contrast ({contrast}%)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={contrast}
                    onChange={(e) => setContrast(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">
                    Saturation ({saturation}%)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={saturation}
                    onChange={(e) => setSaturation(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">
                    Grayscale ({grayscale}%)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={grayscale}
                    onChange={(e) => setGrayscale(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div className="mt-2 border-t border-slate-800 pt-2">
                  <div className="text-slate-400 uppercase tracking-wide mb-1">
                    Advanced Filters
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">
                      Hue ({hue}°)
                    </label>
                    <input
                      type="range"
                      min="-180"
                      max="180"
                      value={hue}
                      onChange={(e) => setHue(parseInt(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">
                      Blur ({blur}px)
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      step="0.1"
                      value={blur}
                      onChange={(e) => setBlur(parseFloat(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">
                      Sepia ({sepia}%)
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={sepia}
                      onChange={(e) => setSepia(parseInt(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">
                      Invert ({invert}%)
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={invert}
                      onChange={(e) => setInvert(parseInt(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </div>

                <div className="mt-2 border-t border-slate-800 pt-2 space-y-1">
                  <div className="text-slate-400 uppercase tracking-wide mb-1">
                    Advanced Tools
                  </div>
                  <button
                    onClick={() => applyPreset("auto")}
                    className="w-full p-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 hover:text-indigo-300"
                  >
                    Auto Enhance
                  </button>
                  <button
                    onClick={() => applyPreset("cinematic")}
                    className="w-full p-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 hover:text-indigo-300"
                  >
                    Cinematic Look
                  </button>
                  <button
                    onClick={() => applyPreset("vintage")}
                    className="w-full p-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 hover:text-indigo-300"
                  >
                    Vintage Film
                  </button>
                  <button
                    onClick={() => applyPreset("matte")}
                    className="w-full p-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 hover:text-indigo-300"
                  >
                    Matte Contrast
                  </button>
                  <button
                    onClick={() => applyPreset("pastel")}
                    className="w-full p-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 hover:text-indigo-300"
                  >
                    Pastel Soft
                  </button>
                  <button
                    onClick={handleResetAdjustments}
                    className="w-full mt-1 p-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 hover:text-indigo-300"
                  >
                    Reset Adjustments
                  </button>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Center Panel - Canvas */}
        <div className="flex-1 flex flex-col bg-slate-900">
          <div className="flex items-center justify-between h-8 border-b border-slate-800 px-3 bg-slate-950">
            <span className="text-slate-400 text-[10px] uppercase tracking-wide">
              Canvas
            </span>
            <span className="text-slate-400 text-[10px]">
              {baseImage ? "Image Loaded" : "No Image"}
            </span>
          </div>

          <div className="flex-1 flex items-center justify-center bg-black">
            <div
              ref={previewRef}
              className="relative w-96 h-64 rounded border border-slate-700 overflow-hidden"
              onMouseDown={handlePreviewMouseDown}
              onMouseMove={handlePreviewMouseMove}
              onMouseUp={handlePreviewMouseUp}
              onMouseLeave={handlePreviewMouseUp}
              style={{
                backgroundColor: canvasBgColor,
                backgroundImage: showGrid
                  ? "linear-gradient(to right, rgba(148,163,184,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.25) 1px, transparent 1px)"
                  : "none",
                backgroundSize: showGrid ? "16px 16px" : undefined,
              }}
            >
              {/* Zoom wrapper */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  transform: `scale(${zoomLevel})`,
                  transformOrigin: "center center",
                }}
              >
                {/* Base layer */}
                <div className="relative w-full h-full">
                  {baseImage ? (
                    <img
                      src={baseImage}
                      alt="Base"
                      className="w-full h-full object-contain"
                      style={{
                        filter: filterString,
                        transform: flipTransform,
                        transformOrigin: "center center",
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
                      <div className="text-center text-slate-500">
                        <div className="text-xl mb-1">🖼️</div>
                        <div className="text-xs">
                          Upload or select an image to start editing
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Shape layers */}
                  {shapeLayers
                    .filter((layer) => layer.visible !== false)
                    .map((layer) => (
                      <div
                        key={layer.id}
                        onMouseDown={(e) =>
                          startDraggingLayer(e, layer, "shape")
                        }
                        className={`absolute border ${
                          selectedShapeLayer === layer.id
                            ? "ring-2 ring-indigo-400"
                            : ""
                        }`}
                        style={{
                          left: layer.x - layer.width / 2,
                          top: layer.y - layer.height / 2,
                          width: layer.width,
                          height: layer.height,
                          borderColor: layer.borderColor,
                          borderWidth: layer.borderWidth,
                          backgroundColor: layer.fillColor,
                          opacity: layer.opacity,
                          borderRadius: layer.radius,
                          cursor:
                            currentTool === "move" || currentTool === "select"
                              ? layer.locked
                                ? "not-allowed"
                                : "move"
                              : "default",
                        }}
                      />
                    ))}

                  {/* Text layers */}
                  {textLayers
                    .filter((layer) => layer.visible !== false)
                    .map((layer) => (
                      <div
                        key={layer.id}
                        onMouseDown={(e) =>
                          startDraggingLayer(e, layer, "text")
                        }
                        className={`absolute px-1 ${
                          selectedTextLayer === layer.id
                            ? "ring-2 ring-indigo-400"
                            : ""
                        }`}
                        style={{
                          left: layer.x,
                          top: layer.y,
                          transform: `translate(-50%, -50%) rotate(${layer.rotation}deg)`,
                          fontSize: layer.fontSize,
                          fontWeight: layer.fontWeight,
                          fontFamily: layer.fontFamily,
                          color: layer.color,
                          opacity: layer.opacity,
                          cursor:
                            currentTool === "move" || currentTool === "select"
                              ? layer.locked
                                ? "not-allowed"
                                : "move"
                              : "text",
                          whiteSpace: "pre",
                        }}
                      >
                        {layer.text}
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Layers & Properties */}
        <aside className="w-64 border-l border-slate-800 bg-slate-950 flex flex-col overflow-auto">
          {/* Layers Panel */}
          <div className="border-b border-slate-800">
            <div className="flex items-center justify-between px-2 py-1 bg-slate-900 text-[10px] uppercase tracking-wide text-slate-400">
              <span>Layers</span>
              <div className="flex gap-1">
                <button
                  onClick={() => {
                    setCurrentTool("text");
                  }}
                  className="px-1 hover:text-indigo-300"
                  title="Add Text Layer"
                >
                  T
                </button>
                <button
                  onClick={() => {
                    setCurrentTool("rect");
                  }}
                  className="px-1 hover:text-indigo-300"
                  title="Add Shape Layer"
                >
                  □
                </button>
              </div>
            </div>

            <div className="max-h-64 overflow-auto px-2 py-2 space-y-1 text-[9px]">
              <div className="p-2 rounded bg-slate-900 text-slate-300 border border-slate-800 flex items-center justify-between">
                <span>Background {baseImage ? "(Image)" : "(Solid)"}</span>
                <span className="text-slate-500 text-[8px]">
                  Flip H:{flipH ? "On" : "Off"} / V:{flipV ? "On" : "Off"}
                </span>
              </div>

              {shapeLayers
                .slice()
                .reverse()
                .map((layer) => (
                  <div
                    key={layer.id}
                    onClick={() => {
                      setSelectedShapeLayer(layer.id);
                      setSelectedTextLayer(null);
                    }}
                    className={`p-2 rounded cursor-pointer transition-colors flex items-center justify-between ${
                      selectedShapeLayer === layer.id
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-900 hover:bg-slate-800 text-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <button
                        className="text-xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          updateShapeLayer(layer.id, {
                            visible: !layer.visible,
                          });
                        }}
                        title={layer.visible === false ? "Show" : "Hide"}
                      >
                        {layer.visible === false ? "👁‍🗨" : "👁"}
                      </button>
                      <button
                        className="text-xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          updateShapeLayer(layer.id, {
                            locked: !layer.locked,
                          });
                        }}
                        title={layer.locked ? "Unlock" : "Lock"}
                      >
                        {layer.locked ? "🔒" : "🔓"}
                      </button>
                      <span>▢ Shape</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteShapeLayer(layer.id);
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))}

              {textLayers
                .slice()
                .reverse()
                .map((layer) => (
                  <div
                    key={layer.id}
                    onClick={() => {
                      setSelectedTextLayer(layer.id);
                      setSelectedShapeLayer(null);
                    }}
                    className={`p-2 rounded cursor-pointer transition-colors flex items-center justify-between ${
                      selectedTextLayer === layer.id
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-900 hover:bg-slate-800 text-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <button
                        className="text-xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          updateTextLayer(layer.id, {
                            visible: !layer.visible,
                          });
                        }}
                        title={layer.visible === false ? "Show" : "Hide"}
                      >
                        {layer.visible === false ? "👁‍🗨" : "👁"}
                      </button>
                      <button
                        className="text-xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          updateTextLayer(layer.id, {
                            locked: !layer.locked,
                          });
                        }}
                        title={layer.locked ? "Unlock" : "Lock"}
                      >
                        {layer.locked ? "🔒" : "🔓"}
                      </button>
                      <span>📝 {layer.text || "Text Layer"}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteTextLayer(layer.id);
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
            </div>
          </div>

          {/* Properties Panel - Text */}
          {selectedText && (
            <div className="border-b border-slate-800 p-3">
              <div className="text-[10px] uppercase tracking-wide text-slate-400 mb-2">
                Text Properties
              </div>
              <div className="space-y-2 text-[9px]">
                <div>
                  <label className="text-slate-400 block mb-1">Text</label>
                  <input
                    type="text"
                    value={selectedText.text}
                    onChange={(e) =>
                      updateTextLayer(selectedText.id, {
                        text: e.target.value,
                      })
                    }
                    className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-300"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-slate-400 block mb-1">
                      Font Size
                    </label>
                    <input
                      type="number"
                      value={selectedText.fontSize}
                      onChange={(e) =>
                        updateTextLayer(selectedText.id, {
                          fontSize: parseInt(e.target.value) || 1,
                        })
                      }
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-300"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">
                      Font Family
                    </label>
                    <select
                      value={selectedText.fontFamily}
                      onChange={(e) =>
                        updateTextLayer(selectedText.id, {
                          fontFamily: e.target.value,
                        })
                      }
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-300"
                    >
                      {FONT_FAMILIES.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Weight</label>
                  <div className="inline-flex rounded overflow-hidden border border-slate-700">
                    <button
                      className={`px-2 py-1 ${
                        selectedText.fontWeight === "normal"
                          ? "bg-slate-700 text-slate-100"
                          : "bg-slate-900"
                      }`}
                      onClick={() =>
                        updateTextLayer(selectedText.id, {
                          fontWeight: "normal",
                        })
                      }
                    >
                      Regular
                    </button>
                    <button
                      className={`px-2 py-1 ${
                        selectedText.fontWeight === "bold"
                          ? "bg-slate-700 text-slate-100"
                          : "bg-slate-900"
                      }`}
                      onClick={() =>
                        updateTextLayer(selectedText.id, { fontWeight: "bold" })
                      }
                    >
                      Bold
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Color</label>
                  <input
                    type="color"
                    value={selectedText.color}
                    onChange={(e) =>
                      updateTextLayer(selectedText.id, {
                        color: e.target.value,
                      })
                    }
                    className="w-full h-7 bg-slate-900 border border-slate-800 rounded cursor-pointer"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">
                    Opacity ({Math.round(selectedText.opacity * 100)}%)
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={Math.round(selectedText.opacity * 100)}
                    onChange={(e) =>
                      updateTextLayer(selectedText.id, {
                        opacity: parseInt(e.target.value) / 100,
                      })
                    }
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">
                    Rotation ({selectedText.rotation}°)
                  </label>
                  <input
                    type="range"
                    min="-180"
                    max="180"
                    value={selectedText.rotation}
                    onChange={(e) =>
                      updateTextLayer(selectedText.id, {
                        rotation: parseInt(e.target.value),
                      })
                    }
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Properties Panel - Shape */}
          {selectedShape && (
            <div className="border-b border-slate-800 p-3">
              <div className="text-[10px] uppercase tracking-wide text-slate-400 mb-2">
                Shape Properties
              </div>
              <div className="space-y-2 text-[9px]">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-slate-400 block mb-1">Width</label>
                    <input
                      type="number"
                      value={selectedShape.width}
                      onChange={(e) =>
                        updateShapeLayer(selectedShape.id, {
                          width: parseInt(e.target.value) || 1,
                        })
                      }
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-300"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">
                      Height
                    </label>
                    <input
                      type="number"
                      value={selectedShape.height}
                      onChange={(e) =>
                        updateShapeLayer(selectedShape.id, {
                          height: parseInt(e.target.value) || 1,
                        })
                      }
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-300"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">
                    Border Color
                  </label>
                  <input
                    type="color"
                    value={selectedShape.borderColor}
                    onChange={(e) =>
                      updateShapeLayer(selectedShape.id, {
                        borderColor: e.target.value,
                      })
                    }
                    className="w-full h-7 bg-slate-900 border border-slate-800 rounded cursor-pointer"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">
                    Fill Color
                  </label>
                  <input
                    type="color"
                    value={selectedShape.fillColor}
                    onChange={(e) =>
                      updateShapeLayer(selectedShape.id, {
                        fillColor: e.target.value,
                      })
                    }
                    className="w-full h-7 bg-slate-900 border border-slate-800 rounded cursor-pointer"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">
                    Border Width ({selectedShape.borderWidth}px)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={selectedShape.borderWidth}
                    onChange={(e) =>
                      updateShapeLayer(selectedShape.id, {
                        borderWidth: parseInt(e.target.value),
                      })
                    }
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">
                    Corner Radius ({selectedShape.radius}px)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="40"
                    value={selectedShape.radius}
                    onChange={(e) =>
                      updateShapeLayer(selectedShape.id, {
                        radius: parseInt(e.target.value),
                      })
                    }
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">
                    Opacity ({Math.round(selectedShape.opacity * 100)}%)
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={Math.round(selectedShape.opacity * 100)}
                    onChange={(e) =>
                      updateShapeLayer(selectedShape.id, {
                        opacity: parseInt(e.target.value) / 100,
                      })
                    }
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Bottom Quick Actions */}
          <div className="p-3">
            <div className="text-[10px] uppercase tracking-wide text-slate-400 mb-2">
              Quick Actions
            </div>
            <div className="space-y-2 text-[9px]">
              <button
                onClick={handleResetAdjustments}
                className="w-full p-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 hover:text-indigo-300"
              >
                Reset All Adjustments
              </button>
              <button
                onClick={() => applyPreset("auto")}
                className="w-full p-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 hover:text-indigo-300"
              >
                Auto Enhance
              </button>
              <button
                onClick={() => applyPreset("cinematic")}
                className="w-full p-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 hover:text-indigo-300"
              >
                Cinematic Look
              </button>
              <button
                onClick={handleExport}
                className="w-full p-2 bg-indigo-600 hover:bg-indigo-500 rounded text-slate-50 font-semibold"
              >
                Export (PNG)
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom Status Bar */}
      <div className="flex items-center justify-between border-t border-slate-800 bg-slate-900 px-3 py-2 text-[9px] text-slate-500">
        <div>
          Tool:{" "}
          <span className="text-slate-300 font-medium capitalize">
            {currentTool}
          </span>
        </div>
        <div>
          Layers: {1 + textLayers.length + shapeLayers.length} • Zoom:{" "}
          {Math.round(zoomLevel * 100)}%
        </div>
      </div>
    </div>
  );
}
