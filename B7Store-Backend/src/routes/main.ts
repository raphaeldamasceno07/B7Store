import { Router } from 'express'
import * as bannerController from '../controllers/banner.js'
import * as productsController from '../controllers/product.js'

export const routes = Router()

// #region Rota ping para teste
/**
 * @openapi
 * /ping:
 *   get:
 *     summary: Testa se a API está online
 *     responses:
 *       200:
 *         description: API respondeu com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 pong:
 *                   type: boolean
 *                   example: true
 */
// #endregion
routes.get('/ping', (req, res) => {
  res.json({ pong: true })
})

// #region Banners get openapi
/**
 * @openapi
 * /banners:
 *   get:
 *     summary: Retorna a lista de banners
 *     tags: [Banners]
 *     description: Endpoint para buscar todos os banners disponíveis para a loja.
 *     responses:
 *       200:
 *         description: Operação bem-sucedida. Retorna uma lista de banners.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   imageUrl:
 *                     type: string
 *                     example: 'http://localhost:4000/images/banner1.jpg'
 */
// #endregion
routes.get('/banners', bannerController.getBanners)

// #region Products get
/**
 * @openapi
 * /products:
 *   get:
 *     summary: Retorna a lista de produtos
 *     tags: [Products]
 *     description: Endpoint para buscar todos os produtos disponíveis para a loja.
 *     responses:
 *       200:
 *          description: Operação bem-sucedida. Retorna uma lista de produtos.
 *          content:
 *            application/json:
 *              schema:
 *                type: array
 *                items:
 *                  type: object
 *                properties:
 *                  id:
 *                    type: integer
 *                    example: 1
 *                  name:
 *                    type: string
 *                    example: 'Produto Exemplo'
 *                  price:
 *                    type: number
 *                    example: 99.99
 *                  imageUrl:
 *                    type: string
 *                    example: 'http://localhost:4000/images/product1.jpg'
 */
// #endregion
routes.get('/products', productsController.getProducts)
