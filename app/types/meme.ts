export interface MemeTemplate {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  description?: string;
}

export type ThemeMode = 'dark' | 'light';

export interface MemeTextStyle {
  fontFamily: string;
  fontSize: number;
  textColor: string;
  strokeColor: string;
  strokeWidth: number;
  shadow: boolean;
}

export interface MemeEditorState {
  templateId: string;
  uploadedImageSrc: string | null;
  topText: string;
  bottomText: string;
  style: MemeTextStyle;
}
