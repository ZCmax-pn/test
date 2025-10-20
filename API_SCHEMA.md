API схема для сервиса мониторинга аккумуляторных батарей.

Device
```json
{
  "id": 1,
  "name": "Датчик-1",
  "firmware_version": "v1.2",
  "status": "on",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T10:30:00Z"
}
Battery
{
  "id": 1,
  "name": "АКБ-001",
  "voltage": 12.0,
  "capacity": 85,
  "lifespan": 3,
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T10:30:00Z"
}
Connection
{
  "id": 1,
  "device_id": 1,
  "battery_id": 1,
  "connected_at": "2024-01-15T10:30:00Z"
}
Devices 
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Датчик-1",
      "firmware_version": "v1.2",
      "status": "on",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ],
  "meta": {
    "total": 1,
    "page": 1,
    "limit": 20,
    "total_pages": 1
  }
}
Devices(id)
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Датчик-1",
    "firmware_version": "v1.2",
    "status": "on",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  }
}
Devices(post)
{
  "name": "Новое устройство",
  "firmware_version": "v2.0",
  "status": "on"
}
{
  "success": true,
  "data": {
    "id": 2,
    "name": "Новое устройство",
    "firmware_version": "v2.0",
    "status": "on",
    "created_at": "2024-01-15T11:00:00Z",
    "updated_at": "2024-01-15T11:00:00Z"
  }
}
Devisec(id) - обновление устройств
{
  "name": "Обновленное устройство",
  "firmware_version": "v2.1",
  "status": "off"
}
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Обновленное устройство",
    "firmware_version": "v2.1",
    "status": "off",
    "updated_at": "2024-01-15T11:30:00Z"
  }
}
Devisec(id) - удаление устройства
{
  "success": true,
  "message": "Устройство удалено"
}
Batteries - полученние списка аккумуляторов
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "АКБ-001",
      "voltage": 12.0,
      "capacity": 85,
      "lifespan": 3,
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ],
  "meta": {
    "total": 1,
    "page": 1,
    "limit": 20,
    "total_pages": 1
  }
}
Batteries(id)
{
  "success": true,
  "data": {
    "id": 1,
    "name": "АКБ-001",
    "voltage": 12.0,
    "capacity": 85,
    "lifespan": 3,
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  }
}
Batteries(post)
{
  "name": "Новый АКБ",
  "voltage": 24.0,
  "capacity": 90,
  "lifespan": 4
}
{
  "success": true,
  "data": {
    "id": 2,
    "name": "Новый АКБ",
    "voltage": 24.0,
    "capacity": 90,
    "lifespan": 4,
    "created_at": "2024-01-15T11:00:00Z",
    "updated_at": "2024-01-15T11:00:00Z"
  }
}
Batteries(id) - обновление аккумуляторов
{
  "name": "Обновленный АКБ",
  "voltage": 24.0,
  "capacity": 80,
  "lifespan": 3
}
Batteries(delete) - удаление аккумуляторов
{
  "success": true,
  "message": "Аккумулятор удален"
}
Connctions - получение списка устройств
{
  "success": true,
  "data": [
    {
      "id": 1,
      "device_id": 1,
      "battery_id": 1,
      "connected_at": "2024-01-15T10:30:00Z",
      "device": {
        "id": 1,
        "name": "Датчик-1",
        "firmware_version": "v1.2",
        "status": "on"
      },
      "battery": {
        "id": 1,
        "name": "АКБ-001",
        "voltage": 12.0,
        "capacity": 85
      }
    }
  ],
  "meta": {
    "total": 1,
    "page": 1,
    "limit": 20,
    "total_pages": 1
  }
}
Получение аккумуляторов устройств
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "АКБ-001",
      "voltage": 12.0,
      "capacity": 85,
      "lifespan": 3,
      "connected_at": "2024-01-15T10:30:00Z"
    }
  ]
}
Получение устройств аккумуляторов
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Датчик-1",
      "firmware_version": "v1.2",
      "status": "on",
      "connected_at": "2024-01-15T10:30:00Z"
    }
  ]
}
Создание подключения
{
  "device_id": 1,
  "battery_id": 2
}
Удаление подключения
{
  "success": true,
  "message": "Подключение удалено"
}
