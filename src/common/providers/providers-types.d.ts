interface Provider {
  name: string;
  status: 'active' | 'inactive';
}

export const PROVIDERS: Provider[] = [
  { name: 'GPT', status: 'active' },
  { name: 'Gemini', status: 'inactive' },
];
