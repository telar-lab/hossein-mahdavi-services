<?php

return [
    'idempotency_fingerprint_key' => env('IDEMPOTENCY_FINGERPRINT_KEY'),
    'idempotency_fingerprint_version' => env('IDEMPOTENCY_FINGERPRINT_VERSION', 'canonical-v1'),
];
