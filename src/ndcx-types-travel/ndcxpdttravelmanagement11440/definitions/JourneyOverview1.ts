import { JourneyPriceClass1 } from "./JourneyPriceClass1";

/**
 * JourneyOverview
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface JourneyOverview1 {
    /** ID_Type|xs:token */
    PriceClassRefID?: string;
    /** JourneyPriceClass[] */
    JourneyPriceClass?: Array<JourneyPriceClass1>;
}
