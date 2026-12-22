# hw05-delivery

Delivery is free for members or for orders of 50 or more. Otherwise it costs 3 + 0.5 per km.

## Test cases

| Case | Order total | Distance (km) | Member | Delivery fee |
|---|---|---|---|---|
| Member | 42 | 6 | true | 0 |
| Big order | 65 | 6 | false | 0 |
| Small order far away | 20 | 12 | false | 9 |

## Terminal output

```
Order: 42, distance: 6 km, member: false, delivery fee: 6
Order: 42, distance: 6 km, member: true, delivery fee: 0
Order: 65, distance: 6 km, member: false, delivery fee: 0
Order: 20, distance: 12 km, member: false, delivery fee: 9
```

## Error

`ReferenceError: fees is not defined`. As a test, I wrote `fees` instead of `fee`. No variable with that name existed. I fixed it by changing the name back to `fee`.
