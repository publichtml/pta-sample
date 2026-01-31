class Micropost < ApplicationRecord
  belongs_to :category

  validates :content, presence: true
end
