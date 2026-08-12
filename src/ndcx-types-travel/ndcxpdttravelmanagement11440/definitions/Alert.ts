import { InventoryDiscrepancyAlert } from "./InventoryDiscrepancyAlert";
import { PinAuthenticationAlert } from "./PinAuthenticationAlert";
import { SecurePaymentAlert } from "./SecurePaymentAlert";

/**
 * Alert
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Alert {
    /** InventoryDiscrepancyAlert */
    InventoryDiscrepancyAlert?: InventoryDiscrepancyAlert;
    /** PIN_AuthenticationAlert */
    PIN_AuthenticationAlert?: PinAuthenticationAlert;
    /** SecurePaymentAlert */
    SecurePaymentAlert?: SecurePaymentAlert;
}
