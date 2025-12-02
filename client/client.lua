--[[
    Client-side script para comunicación con NUI
    Ejemplo simple pero funcional
]]

-- Variables locales
local nuiOpen = false
local playerStats = {
    health = 100,
    armor = 0,
    money = 0
}

-- ============================================
-- FUNCIONES DE UTILIDAD
-- ============================================

--- Envía mensaje al NUI (React)
---@param action string Nombre del evento
---@param data table Datos a enviar
local function SendNUIMessage(action, data)
    SendNUIMessage({
        action = action,
        data = data
    })
end

--- Toggle NUI visibility
---@param visible boolean
local function SetNuiVisibility(visible)
    nuiOpen = visible
    SetNuiFocus(visible, visible)
    SendNUIMessage('setVisible', { visible = visible })
end

--- Actualiza stats del jugador en el NUI
local function UpdatePlayerStats()
    local ped = PlayerPedId()
    
    playerStats.health = math.floor((GetEntityHealth(ped) - 100) / (GetEntityMaxHealth(ped) - 100) * 100)
    playerStats.armor = GetPedArmour(ped)
    
    -- Obtener dinero (ejemplo con ESX o QB-Core)
    -- playerStats.money = ESX.GetPlayerData().money or 0
    -- playerStats.money = QBCore.Functions.GetPlayerData().money.cash or 0
    
    -- Mock data para pruebas (reemplazar con tu framework)
    playerStats.money = math.random(1000, 10000)
    
    -- Enviar al NUI
    SendNUIMessage('playerStats:update', playerStats)
end

-- ============================================
-- COMANDOS (Para testing)
-- ============================================

-- Comando para abrir menú
RegisterCommand('openmenu', function()
    SetNuiVisibility(true)
end, false)

-- Comando para cerrar menú
RegisterCommand('closemenu', function()
    SetNuiVisibility(false)
end, false)

-- Comando para testear actualización de stats
RegisterCommand('updatestats', function()
    UpdatePlayerStats()
end, false)

-- ============================================
-- KEYBINDS (Atajos de teclado)
-- ============================================

-- F1 para abrir menú
RegisterKeyMapping('openmenu', 'Abrir Menu Principal', 'keyboard', 'F1')

-- ESC para cerrar
RegisterCommand('+closemenu', function()
    if nuiOpen then
        SetNuiVisibility(false)
    end
end, false)
RegisterKeyMapping('+closemenu', 'Cerrar Menu NUI', 'keyboard', 'ESCAPE')

-- ============================================
-- CALLBACKS DESDE EL NUI
-- ============================================

-- Callback genérico desde el NUI
RegisterNUICallback('menu:action', function(data, cb)
    local action = data.action
    
    print('[NUI] Acción recibida:', action)
    
    if action == 'heal' then
        -- Curar jugador
        local ped = PlayerPedId()
        SetEntityHealth(ped, GetEntityMaxHealth(ped))
        
        -- Actualizar stats
        UpdatePlayerStats()
        
        -- Respuesta al NUI
        cb({ success = true, message = 'Jugador curado' })
        
    elseif action == 'armor' then
        -- Agregar armadura
        local ped = PlayerPedId()
        SetPedArmour(ped, 100)
        
        UpdatePlayerStats()
        cb({ success = true, message = 'Armadura agregada' })
        
    elseif action == 'money' then
        -- Agregar dinero (mock)
        playerStats.money = playerStats.money + 1000
        UpdatePlayerStats()
        
        -- Con framework real:
        -- ESX.ShowNotification('Recibiste $1000')
        -- TriggerServerEvent('esx:addMoney', 1000)
        
        cb({ success = true, message = 'Dinero agregado' })
        
    else
        cb({ success = false, error = 'Acción no reconocida' })
    end
end)

-- Callback para cerrar NUI desde React
RegisterNUICallback('closeNui', function(data, cb)
    SetNuiVisibility(false)
    cb({ success = true })
end)

-- ============================================
-- LOOPS Y THREADS
-- ============================================

-- Thread para actualizar stats cada 5 segundos
CreateThread(function()
    while true do
        Wait(5000) -- 5 segundos
        
        -- Solo actualizar si el jugador está vivo
        local ped = PlayerPedId()
        if not IsEntityDead(ped) then
            UpdatePlayerStats()
        end
    end
end)

-- Thread para detectar muerte del jugador
CreateThread(function()
    while true do
        Wait(1000)
        
        local ped = PlayerPedId()
        if IsEntityDead(ped) then
            -- Cerrar NUI si está abierto
            if nuiOpen then
                SetNuiVisibility(false)
            end
            
            -- Enviar evento de muerte al NUI
            SendNUIMessage('player:died', {})
        end
    end
end)

-- ============================================
-- EVENTOS DEL SERVIDOR (Opcional)
-- ============================================

-- Ejemplo: Recibir notificación desde el servidor
RegisterNetEvent('tu-recurso:notify', function(message, type)
    SendNUIMessage('notification:show', {
        message = message,
        type = type or 'info'
    })
end)

-- Ejemplo: Abrir menú desde servidor
RegisterNetEvent('tu-recurso:openMenu', function()
    SetNuiVisibility(true)
end)

-- ============================================
-- INICIALIZACIÓN
-- ============================================

CreateThread(function()
    print('^2[NUI Boilerplate]^7 Cliente iniciado correctamente')
    
    -- Enviar stats iniciales después de 2 segundos
    Wait(2000)
    UpdatePlayerStats()
end)

-- Debug: Mostrar cuando el recurso se detiene
AddEventHandler('onResourceStop', function(resourceName)
    if GetCurrentResourceName() ~= resourceName then return end
    
    -- Cerrar NUI
    SetNuiVisibility(false)
    
    print('^3[NUI Boilerplate]^7 Cliente detenido')
end)
