<?php
// Copy into the active child theme functions.php (without the opening PHP tag).
add_action('rest_api_init', function () {
    register_rest_route('react/v1', '/menu', [
        'methods' => 'GET',
        'permission_callback' => '__return_true',
        'callback' => function () {
            $items = wp_get_nav_menu_items('Header Menu');
            $result = [];
            foreach ($items ?: [] as $item) {
                $result[] = [
                    'id' => (int) $item->ID,
                    'title' => wp_strip_all_tags($item->title),
                    'url' => esc_url_raw($item->url),
                    'parent' => (int) $item->menu_item_parent,
                    'target' => $item->target,
                ];
            }
            return rest_ensure_response($result);
        },
    ]);
});
