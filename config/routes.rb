Rails.application.routes.draw do
  resources :microposts
  # Defines the root path route ("/")
  root "home#welcome"

  resources :categories
end
