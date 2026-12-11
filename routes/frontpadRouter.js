const Router = require('express')
const router = new Router()
const rateLimit = require('express-rate-limit')
const checkRoleMiddleware = require('../middleware/checkRoleMiddleware')
const frontpadController = require('../controllers/frontpadController')

const sendOrderLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Слишком много заказов за короткое время. Попробуйте через несколько минут или позвоните нам.'
  }
})

// Отправка заказа в Frontpad
router.post('/send-order', sendOrderLimiter, frontpadController.sendOrder)



// Получение списка товаров из Frontpad
router.get('/products', checkRoleMiddleware, frontpadController.getProducts)

// Получение стоп-листа из Frontpad
router.get('/stops', checkRoleMiddleware, frontpadController.getStops)

module.exports = router
