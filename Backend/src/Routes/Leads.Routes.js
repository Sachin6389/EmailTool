import{Router}  from 'express'
import {listOfleads,
  SingleLead,
  UpdateLeads,
  RemoveLeads,
  LeadsAdd,
} from '../Controlers/Leads.Controler.js'
const Leadsrouter= Router()
Leadsrouter.route("/leads").get(listOfleads)
Leadsrouter.route("/lead/:LeadID").get(SingleLead)
Leadsrouter.route("/updatelead/:LeadID").put(UpdateLeads)
Leadsrouter.route("/removelead/:LeadID").delete(RemoveLeads)
Leadsrouter.route("/addlead").post(LeadsAdd)

export default Leadsrouter
