import { ServiceReferences1 } from "./ServiceReferences1";

/**
 * AssociatedService
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface AssociatedService {
    /** xs:token */
    BundleReference?: string;
    /** ServiceReferences[] */
    ServiceReferences?: Array<ServiceReferences1>;
}
