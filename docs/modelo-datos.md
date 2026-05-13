# Modelo de datos inicial

## profiles

- `id`
- `name`
- `role`
- `commune`
- `verified`
- `rating`
- `completed_rentals`

## items

- `id`
- `owner_id`
- `title`
- `category`
- `commune`
- `description`
- `price_day`
- `deposit`
- `status`
- `images`
- `rules`
- `availability`

## rental_requests

- `id`
- `item_id`
- `requester_name`
- `requester_phone`
- `start_date`
- `end_date`
- `status`
- `total`
- `created_at`

## reviews

- `id`
- `request_id`
- `from_user_id`
- `to_user_id`
- `rating`
- `comment`

## admin_events

- `id`
- `type`
- `entity`
- `status`
- `created_at`
- `notes`
