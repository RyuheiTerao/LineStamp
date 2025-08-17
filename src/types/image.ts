export type ProviderName = 'openai' | 'stability' | 'dummy'

export interface GenerateParams {
  prompts: string[]
  // 固定 370x320 を使用（将来拡張用に型は残す）
  size?: '370x320'
}

export interface GeneratedImage {
  prompt: string
  dataUrl: string // base64 data URL
}

export interface IImageGenerator {
  generateBatch(params: GenerateParams): Promise<GeneratedImage[]>
}
