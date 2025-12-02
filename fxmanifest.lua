fx_version 'cerulean'
game 'gta5'

author 'Tu Nombre'
description 'FiveM NUI Boilerplate - React + TypeScript'
version '1.0.0'

-- Scripts del cliente
client_scripts {
    'client/client.lua'
}

-- Archivos del NUI
ui_page 'web/dist/index.html'

files {
    'web/dist/index.html',
    'web/dist/**/*'
}

-- Dependencias (opcional)
-- dependencies {
--     'ox_lib'
-- }
