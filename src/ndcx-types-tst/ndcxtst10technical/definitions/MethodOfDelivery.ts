import { ElementManagement } from "./ElementManagement";
import { DeliveryDetails } from "./DeliveryDetails";

/** methodOfDelivery */
export interface MethodOfDelivery {
    /** elementManagement */
    elementManagement?: ElementManagement;
    /** deliveryDetails */
    deliveryDetails?: DeliveryDetails;
}
