import  AdminJs from "adminjs";
import AdminJsFastify from "@adminjs/fastify";
import * as AdminJsMongoose from "@adminjs/mongoose";
import * as models from "../models/index.js";
import { dark, light, noSidebar } from "@adminjs/themes";
import { authenticate, COOKIE_PASSWORD, sessionStore } from "./config.js";


AdminJs.registerAdapter(AdminJsMongoose)

export const admin = new AdminJs({
    resources:[
        {
                resource: models.Customer,
                options: {
                    listProperties: ["phone", "role", "isActivated"],
                    filterProperties: ["phone", "role"],
                },

                resource: models.DeliveryPartner,
                options:{
                    listProperties: ["email", "role", "isActivated"],
                    filterProperties: ["email", "role"],
                },

                resource: models.Admin,
                options:{
                    listProperties: ["email", "role", "isActivated"],
                    filterProperties: ["email", "role"],
                },
            },
        {resource: models.Branch},
        {resource: models.Product},
        {resource: models.Category},
        {resource: models.Order},
        {resource: models.Counter},
    ],

    branding:{
        componyName: "Delivery app",
        withMadeWithLove: false,

    },
    defaultTheme: dark.id,
    availableThemes: [dark, light, noSidebar],
    rootPath: '/admin'
})

export const buildAdminRouter = async(app) => {
    await AdminJsFastify.buildAuthenticatedRouter(
        admin,
        {
            authenticate,
            cookiePassword: COOKIE_PASSWORD,
            cookieName: 'adminjs'
        },

        app,
        {
            store: sessionStore,
            saveUnintialized: true,
            secret: COOKIE_PASSWORD,
            cookie:{
                httpOnly: process.env.NODE_ENV === "production",
                secure: process.env.NODE_ENV === "production",
            },
        }
    )
}