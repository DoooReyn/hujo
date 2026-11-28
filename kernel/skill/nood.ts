/*******************************************
 * ██╗  ██╗ ██╗   ██╗      ██╗  ██████╗
 * ██║  ██║ ██║   ██║      ██║ ██╔═══██╗
 * ███████║ ██║   ██║      ██║ ██║   ██║
 * ██╔══██║ ██║   ██║ ██   ██║ ██║   ██║
 * ██║  ██║ ╚██████╔╝ ╚█████╔╝ ╚██████╔╝
 * ╚═╝  ╚═╝  ╚═════╝   ╚════╝   ╚═════╝
 * Copyright (c) 2026 archer0423
 *******************************************/

import {
  dragonBones,
  js,
  sp,
  AudioSource,
  BlockInputEvents,
  Button,
  Camera,
  Canvas,
  Component,
  EditBox,
  Graphics,
  Label,
  Layout,
  Mask,
  Node,
  PageView,
  ParticleSystem2D,
  ProgressBar,
  RichText,
  RigidBody2D,
  ScrollBar,
  ScrollView,
  Slider,
  Sorting2D,
  Sprite,
  TiledMap,
  TiledTile,
  Toggle,
  ToggleContainer,
  UITransform,
  VideoPlayer,
  WebView,
  Widget,
} from 'cc';

const MAPPINGS: Record<string, string> = {
  Button: 'btn',
  Label: 'text',
  RichText: 'rich',
  UITransform: 'transform',
  Sprite: 'image',
  Mask: 'mask',
  Graphics: 'pen',
  ScrollView: 'sroller',
  ScrollBar: 'srollbar',
  PageView: 'page',
  Slider: 'slider',
  TiledMap: 'tiledmap',
  TiledTile: 'tiledtile',
  Canvas: 'canvas',
  Camera: 'camera',
  Layout: 'layout',
  ProgressBar: 'probar',
  Toggle: 'toggle',
  ToggleContainer: 'toggles',
  VideoPlayer: 'video',
  AudioSource: 'audio',
  WebView: 'web',
  Widget: 'widget',
  ParticleSystem2D: 'particle',
  BlockInputEvents: 'blockie',
  EditBox: 'edit',
  Skeleton: 'spine',
  ArmatureDisplay: 'dragon',
  Sorting2D: 'sorting2d',
  RigidBody2D: 'body2d',
};

export interface UiProps {
  btn: Button;
  text: Label;
  rich: RichText;
  transform: UITransform;
  image: Sprite;
  mask: Mask;
  pen: Graphics;
  sroller: ScrollView;
  srollbar: ScrollBar;
  page: PageView;
  slider: Slider;
  tiledmap: TiledMap;
  tiledtile: TiledTile;
  canvas: Canvas;
  camera: Camera;
  layout: Layout;
  probar: ProgressBar;
  toggle: Toggle;
  toggles: ToggleContainer;
  video: VideoPlayer;
  audio: AudioSource;
  web: WebView;
  widget: Widget;
  particle: ParticleSystem2D;
  blockie: BlockInputEvents;
  edit: EditBox;
  spine: sp.Skeleton;
  dragon: dragonBones.ArmatureDisplay;
  sorting2d: Sorting2D;
  body2d: RigidBody2D;

  [k: string]: Component;
}

/**
 * 获取节点具名的所有组件（UI 属性）
 * @param node 节点
 * @returns UI 属性映射表
 */
export function GetUiProps(node: Node): Partial<UiProps> {
  if (!('props' in node)) {
    const props = Object.create(null);
    for (const com of node.components) {
      const name = js.getClassName(com);
      const dot = name.indexOf('.');
      const key = dot > 0 ? name.slice(dot + 1) : name;
      const ret = key in MAPPINGS ? MAPPINGS[key] : key.toLowerCase();
      props[ret] = com;
    }
    Object.defineProperty(node, 'props', { value: props });
  }
  return (<any>node).props!;
}
