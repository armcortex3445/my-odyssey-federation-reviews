import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "./src/schema.graphql",
  generates: {
    "./src/types.ts": {
      plugins: ["typescript", "typescript-resolvers"],
      config: {
        contextType: "./context#DataSourceContext",
        federation: true,

        //TODO : mappers 옵션을 통해 변경되는 resolver 타입의 구성이 인자인가 반환 타입인가?
        //내가 확인한 결과, resolver 타입의 반환 타입이 ListingEntityRepresentation 으로 변경된다.
        mappers : {
          Listing : "./models#ListingEntityRepresentation"
        },
      }
    },
  },
};

export default config;