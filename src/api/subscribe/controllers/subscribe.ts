export default {
	async create(ctx) {
		const { email } = ctx.request.body || {};
		if (!email) {
			return ctx.badRequest('Email required');
		}
		try {
			// Pre-check to avoid generic errors and return 409 ourselves
			const existing = await strapi.db
				.query('api::subscriber.subscriber')
				.findOne({ where: { email } });
			if (existing) {
				return ctx.conflict('Already subscribed');
			}
			const rec = await strapi.db
				.query('api::subscriber.subscriber')
				.create({ data: { email } });
			return ctx.created({ id: rec.id });
		} catch (err) {
			// Postgres unique violation
			if ((err as any)?.code === '23505') {
				return ctx.conflict('Already subscribed');
			}
			throw err;
		}
	},
};


