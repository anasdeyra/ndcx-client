import { CollectionPoint1 } from "./CollectionPoint1";
import { Conversion2 } from "./Conversion2";

/** Tax */
export interface Tax1 {
    /** xsd:string */
    Qualifier?: string;
    /** xsd:decimal */
    Amount?: number;
    /** xsd:string */
    Nation?: string;
    /** xsd:string */
    TaxCode?: string;
    /** xsd:string */
    TaxType?: string;
    /** CollectionPoint[] */
    CollectionPoint?: Array<CollectionPoint1>;
    /** xsd:decimal */
    LocalAmount?: number;
    /** ShortDescSimpleType|xsd:string|maxLength */
    Description?: string;
    /** Conversion */
    Conversion?: Conversion2;
    /** xsd:decimal */
    FiledAmount?: number;
    /** AlphaNumericStringLength1to3 */
    FileTaxType?: string;
    /** AlphaNumericStringLength1to3 */
    AddlTaxType?: string;
    /** AlphaNumericStringLength1to3 */
    AddlFiledTaxType?: string;
}
