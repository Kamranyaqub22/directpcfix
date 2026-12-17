import * as migration_20260702_154757_initial from './20260702_154757_initial';
import * as migration_20260702_154759_site_settings_v2 from './20260702_154759_site_settings_v2';
import * as migration_20260702_154759b_payload_3_94 from './20260702_154759b_payload_3_94';
import * as migration_20260702_154759c_landline from './20260702_154759c_landline';
import * as migration_20260702_154800_seed from './20260702_154800_seed';
import * as migration_20260703_120000_add_reviews from './20260703_120000_add_reviews';
import * as migration_20260703_130000_blog_calendar from './20260703_130000_blog_calendar';
import * as migration_20260705_090000_enquiry_postcode from './20260705_090000_enquiry_postcode';
import * as migration_20261201_090000_more_posts from './20261201_090000_more_posts';
import * as migration_20261215_090000_phone_numbers from './20261215_090000_phone_numbers';
import * as migration_20261217_090000_landline_inside_m25 from './20261217_090000_landline_inside_m25';

export const migrations = [
  {
    up: migration_20260702_154757_initial.up,
    down: migration_20260702_154757_initial.down,
    name: '20260702_154757_initial'
  },
  {
    up: migration_20260702_154759_site_settings_v2.up,
    down: migration_20260702_154759_site_settings_v2.down,
    name: '20260702_154759_site_settings_v2'
  },
  {
    up: migration_20260702_154759b_payload_3_94.up,
    down: migration_20260702_154759b_payload_3_94.down,
    name: '20260702_154759b_payload_3_94'
  },
  {
    up: migration_20260702_154759c_landline.up,
    down: migration_20260702_154759c_landline.down,
    name: '20260702_154759c_landline'
  },
  {
    up: migration_20260702_154800_seed.up,
    down: migration_20260702_154800_seed.down,
    name: '20260702_154800_seed'
  },
  {
    up: migration_20260703_120000_add_reviews.up,
    down: migration_20260703_120000_add_reviews.down,
    name: '20260703_120000_add_reviews'
  },
  {
    up: migration_20260703_130000_blog_calendar.up,
    down: migration_20260703_130000_blog_calendar.down,
    name: '20260703_130000_blog_calendar'
  },
  {
    up: migration_20260705_090000_enquiry_postcode.up,
    down: migration_20260705_090000_enquiry_postcode.down,
    name: '20260705_090000_enquiry_postcode'
  },
  {
    up: migration_20261201_090000_more_posts.up,
    down: migration_20261201_090000_more_posts.down,
    name: '20261201_090000_more_posts'
  },
  {
    up: migration_20261215_090000_phone_numbers.up,
    down: migration_20261215_090000_phone_numbers.down,
    name: '20261215_090000_phone_numbers'
  },
  {
    up: migration_20261217_090000_landline_inside_m25.up,
    down: migration_20261217_090000_landline_inside_m25.down,
    name: '20261217_090000_landline_inside_m25'
  },
];
