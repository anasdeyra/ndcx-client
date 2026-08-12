import { AffinityRequest } from "./AffinityRequest";
import { OriginDestRequest } from "./OriginDestRequest";
import { SpecificOriginDestRequest } from "./SpecificOriginDestRequest";
import { ShoppingResponse1 } from "./ShoppingResponse1";
import { SelectedOffer3 } from "./SelectedOffer3";

/**
 * FlightRequest
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface FlightRequest {
    /** AffinityRequest */
    AffinityRequest?: AffinityRequest;
    /** OriginDestRequest[] */
    OriginDestRequest?: Array<OriginDestRequest>;
    /** SpecificOriginDestRequest[] */
    SpecificOriginDestRequest?: Array<SpecificOriginDestRequest>;
    /** ShoppingResponse */
    ShoppingResponse?: ShoppingResponse1;
    /** SelectedOffer[] */
    SelectedOffer?: Array<SelectedOffer3>;
}
