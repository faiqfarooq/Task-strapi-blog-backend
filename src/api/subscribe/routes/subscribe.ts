export default {
	routes: [
		{
			method: 'POST',
			path: '/subscribe',
			handler: 'subscribe.create',
			config: { auth: false },
		},
	],
};


