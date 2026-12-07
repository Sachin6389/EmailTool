import{Router}  from 'express'
import {listOfcompains,
  SingleCompain,
  CompainAdd,
  RemoveCompains,} from "../Controlers/Compain.Controler.js"

const Compainrouter= Router()
Compainrouter.route("/compains").get(listOfcompains)
Compainrouter.route("/compain/:CompainID").get(SingleCompain)
Compainrouter.route("/addcompain").post(CompainAdd)
Compainrouter.route("/removecompain/:CompainID").delete(RemoveCompains)
export default Compainrouter