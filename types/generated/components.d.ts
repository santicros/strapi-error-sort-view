import type { Schema, Struct } from '@strapi/strapi';

export interface TestingCta extends Struct.ComponentSchema {
  collectionName: 'components_testing_ctas';
  info: {
    displayName: 'cta';
  };
  attributes: {
    label: Schema.Attribute.String;
    link: Schema.Attribute.String;
  };
}

export interface TestingTest extends Struct.ComponentSchema {
  collectionName: 'components_testing_tests';
  info: {
    displayName: 'test';
  };
  attributes: {
    cta: Schema.Attribute.Component<'testing.cta', false>;
    description: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'testing.cta': TestingCta;
      'testing.test': TestingTest;
    }
  }
}
