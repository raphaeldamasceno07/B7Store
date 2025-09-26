import { RequestHandler } from 'express'
import { getProductsSchema } from '../schemas/get-product-schema.js'
import { getAllProducts } from '../services/products.js'
import { getAbsoluteImageUrl } from '../utils/get-absolute-imageUrl.js'

export const getProducts: RequestHandler = async (req, res) => {
  const parseResult = getProductsSchema.safeParse(req.query)

  if (!parseResult.success) {
    res.status(400).json('Parâmetros inválidos')
    return
  }

  const { metadata, limit, orderBy } = parseResult.data

  const parsedLimit = limit ? parseInt(limit) : undefined
  const parsedMetadata = metadata ? JSON.parse(metadata) : undefined

  const products = await getAllProducts({
    metadata: parsedMetadata,
    limit: parsedLimit,
    order: orderBy,
  })

  const productsWithAbsoluteUrl = products.map((product) => ({
    ...product,
    image: product.image ? getAbsoluteImageUrl(product.image) : null,
    liked: false, //TODO: once have funcionallity, fetch this.
  }))

  res.json({ error: null, products: productsWithAbsoluteUrl })
}
