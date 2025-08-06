import {OpenAPIHandler} from "@orpc/openapi/node"
import  {ZodToJsonSchemaConverter} from "@orpc/zod/zod4"
import {
  experimental_SmartCoercionPlugin as SmartCoercionPlugin
} from '@orpc/json-schema'
import { OpenAPIReferencePlugin } from '@orpc/openapi/plugins'
import { appRouter } from "@/routers"
import { onError } from "@orpc/server"
import { CORSPlugin } from "@orpc/server/plugins"

export const openapiHandler = new OpenAPIHandler(appRouter, {
    interceptors:[
        onError((error) => {
          console.error(error)
        }), 
    ],
  plugins: [
    new OpenAPIReferencePlugin({
      schemaConverters: [
        new ZodToJsonSchemaConverter(),
      ],
      specGenerateOptions: {
        info: {
          title: 'ORPC Playground',
          version: '1.0.0',
        },
      },
    }),
    new SmartCoercionPlugin({
        schemaConverters: [
            new ZodToJsonSchemaConverter()
        ]
    })
    ,new CORSPlugin()
  ]
})