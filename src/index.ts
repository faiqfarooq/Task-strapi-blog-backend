// import type { Core } from '@strapi/strapi';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi } /*: { strapi: Core.Strapi } */) {
    try {
      const i18n = strapi.plugin('i18n')?.service('locales');
      if (i18n) {
        const locales = await i18n.find();
        const have = new Set((locales || []).map((l: any) => l.code));
        if (!have.has('en')) {
          await i18n.create({ name: 'English', code: 'en' });
        }
        if (!have.has('ar')) {
          await i18n.create({ name: 'Arabic', code: 'ar' });
        }
      }
    } catch (err) {
      strapi.log.warn(`i18n bootstrap failed: ${(err as Error)?.message}`);
    }

    // Attempt to auto-enable public permissions for read endpoints and subscribe
    try {
      const roleService = strapi.service('plugin::users-permissions.role') as any;
      if (roleService) {
        const roles = await roleService.find();
        const publicRole = Array.isArray(roles)
          ? roles.find((r: any) => r.type === 'public' || r.code === 'public' || r.name === 'Public')
          : roles;
        if (publicRole?.id) {
          await roleService.updateRole(publicRole.id, {
            permissions: {
              'api::service': {
                controllers: {
                  service: { find: { enabled: true }, findOne: { enabled: true } },
                },
              },
              'api::team': {
                controllers: {
                  team: { find: { enabled: true }, findOne: { enabled: true } },
                },
              },
              'api::blog': {
                controllers: {
                  blog: { find: { enabled: true }, findOne: { enabled: true } },
                },
              },
              'api::subscribe': {
                controllers: {
                  subscribe: { create: { enabled: true } },
                },
              },
            },
          });
        }
      }
    } catch (err) {
      strapi.log.warn(`permissions bootstrap skipped: ${(err as Error)?.message}`);
    }
  },
};
