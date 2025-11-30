erDiagram
    SCHOOL ||--o{ PRODUCT : has
    PRODUCT ||--o{ PRODUCT_VARIANT : has
    SIZE ||--o{ PRODUCT_VARIANT : defines

    SCHOOL ||--o{ ORDER : receives
    ORDER ||--o{ ORDER_ITEM : contains
    PRODUCT_VARIANT ||--o{ ORDER_ITEM : "is ordered as"

    BRANCH ||--o{ INVENTORY : stores
    PRODUCT_VARIANT ||--o{ INVENTORY : "stocked as"

    ORDER ||--o| ADDRESS : "ships to (optional)"
    BRANCH ||--o{ ORDER : "pickup location (optional)"

    SCHOOL {
        int id
        varchar code
        varchar name
    }

    PRODUCT {
        int id
        int school_id
        varchar name
        varchar description
    }

    SIZE {
        int id
        varchar code
        varchar label
    }

    PRODUCT_VARIANT {
        int id
        int product_id
        int size_id
        varchar variant_sku
        numeric price
    }

    BRANCH {
        int id
        varchar name
        varchar code
    }

    INVENTORY {
        int id
        int branch_id
        int product_variant_id
        int quantity_on_hand
        int quantity_reserved
    }

    ORDER {
        int id
        int school_id
        int pickup_branch_id
        int shipping_address_id
        varchar status
        varchar delivery_type
        numeric total_amount
    }

    ORDER_ITEM {
        int id
        int order_id
        int product_variant_id
        int quantity
        numeric unit_price
    }

    ADDRESS {
        int id
        varchar name
        varchar line1
        varchar city
        varchar postal_code
    }
