import * as migration_20261017_065505_initial from './20261017_065505_initial';
import * as migration_20261017_072714_profile_years_languages from './20261017_072714_profile_years_languages';
import * as migration_20261017_072900_profile_clients from './20261017_072900_profile_clients';
import * as migration_20261017_073000_seed_profile from './20261017_073000_seed_profile';
import * as migration_20261017_080000_fill_profile_years_languages from './20261017_080000_fill_profile_years_languages';
import * as migration_20261017_081000_fill_profile_clients from './20261017_081000_fill_profile_clients';
import * as migration_20261017_090000_update_wme_role_and_credly from './20261017_090000_update_wme_role_and_credly';
import * as migration_20261017_105853_designs from './20261017_105853_designs';
import * as migration_20261125_073633_blog_posts from './20261125_073633_blog_posts';
import * as migration_20261228_091500_dynamic_bio from './20261228_091500_dynamic_bio';

export const migrations = [
  {
    up: migration_20261017_065505_initial.up,
    down: migration_20261017_065505_initial.down,
    name: '20261017_065505_initial',
  },
  {
    up: migration_20261017_072714_profile_years_languages.up,
    down: migration_20261017_072714_profile_years_languages.down,
    name: '20261017_072714_profile_years_languages',
  },
  {
    up: migration_20261017_072900_profile_clients.up,
    down: migration_20261017_072900_profile_clients.down,
    name: '20261017_072900_profile_clients',
  },
  {
    up: migration_20261017_073000_seed_profile.up,
    down: migration_20261017_073000_seed_profile.down,
    name: '20261017_073000_seed_profile',
  },
  {
    up: migration_20261017_080000_fill_profile_years_languages.up,
    down: migration_20261017_080000_fill_profile_years_languages.down,
    name: '20261017_080000_fill_profile_years_languages',
  },
  {
    up: migration_20261017_081000_fill_profile_clients.up,
    down: migration_20261017_081000_fill_profile_clients.down,
    name: '20261017_081000_fill_profile_clients',
  },
  {
    up: migration_20261017_090000_update_wme_role_and_credly.up,
    down: migration_20261017_090000_update_wme_role_and_credly.down,
    name: '20261017_090000_update_wme_role_and_credly',
  },
  {
    up: migration_20261017_105853_designs.up,
    down: migration_20261017_105853_designs.down,
    name: '20261017_105853_designs',
  },
  {
    up: migration_20261125_073633_blog_posts.up,
    down: migration_20261125_073633_blog_posts.down,
    name: '20261125_073633_blog_posts',
  },
  {
    up: migration_20261228_091500_dynamic_bio.up,
    down: migration_20261228_091500_dynamic_bio.down,
    name: '20261228_091500_dynamic_bio'
  },
];
