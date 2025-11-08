import type { StrapiEnv } from './types';

export default ({ env }: { env: StrapiEnv }) => ({
	upload: {
		config: {
			provider: 'strapi-upload-supabase-provider',
			providerOptions: {
				apiUrl: env('SUPABASE_URL'),
				apiKey: env('SUPABASE_SERVICE_ROLE_KEY', env('SUPABASE_API_KEY')),
				bucket: env('SUPABASE_BUCKET', 'strapi-uploads') ?? 'strapi-uploads',
				directory: env('SUPABASE_BUCKET_DIR', '') ?? '',
			},
			sizeLimit: env.int('UPLOAD_SIZE_LIMIT', 1000 * 1000 * 50), // 50MB default
		},
	},
});
