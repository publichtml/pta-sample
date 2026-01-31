Rails.application.routes.draw do
  # Defines the root path route ("/")
  root "home#welcome"

  resources :categories
end
