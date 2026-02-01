# PTA Sample Application Test Plan

## Application Overview

PTA Sample is a Rails application with two main resources: Categories and Microposts. Microposts belong to Categories. The application provides full CRUD operations for both resources.

## Test Scenarios

### 1. Homepage Tests

**Seed:** `tests/seed.spec.ts`

#### 1.1. should display homepage with navigation links

**File:** `tests/homepage/should-display-homepage-with-navigation-links.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000
    - expect: The page should display the heading 'Welocome'
    - expect: The page should show a link to 'Micropost'
    - expect: The page should show a link to 'Category'

#### 1.2. should navigate to Micropost page from homepage

**File:** `tests/homepage/should-navigate-to-micropost-page.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000
    - expect: The homepage should be displayed
  2. Click on the 'Micropost' link
    - expect: The page URL should be http://localhost:3000/microposts
    - expect: The page should display the heading 'Microposts'

#### 1.3. should navigate to Category page from homepage

**File:** `tests/homepage/should-navigate-to-category-page.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000
    - expect: The homepage should be displayed
  2. Click on the 'Category' link
    - expect: The page URL should be http://localhost:3000/categories
    - expect: The page should display the heading 'Categories'

### 2. Category CRUD Tests

**Seed:** `tests/seed.spec.ts`

#### 2.1. should create a new category

**File:** `tests/categories/should-create-new-category.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/categories/new
    - expect: The page should display the heading 'New category'
    - expect: The page should show a textbox for 'Name'
    - expect: The page should show a 'Create Category' button
  2. Enter 'Technology' in the Name field
    - expect: The Name field should contain 'Technology'
  3. Click the 'Create Category' button
    - expect: The page should display 'Category was successfully created.'
    - expect: The page should show the category name 'Technology'

#### 2.2. should display category list

**File:** `tests/categories/should-display-category-list.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/categories
    - expect: The page should display the heading 'Categories'
    - expect: The page should show a 'New category' link

#### 2.3. should edit an existing category

**File:** `tests/categories/should-edit-existing-category.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/categories/new and create a category named 'Sports'
    - expect: The category should be created successfully
  2. Click the 'Edit this category' link
    - expect: The page should display the heading 'Editing category'
    - expect: The Name field should contain 'Sports'
  3. Change the Name to 'Athletics'
    - expect: The Name field should contain 'Athletics'
  4. Click the 'Update Category' button
    - expect: The page should display 'Category was successfully updated.'
    - expect: The page should show the category name 'Athletics'

#### 2.4. should delete a category

**File:** `tests/categories/should-delete-category.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/categories/new and create a category named 'ToDelete'
    - expect: The category should be created successfully
  2. Click the 'Destroy this category' button and confirm
    - expect: The page should display 'Category was successfully destroyed.'
    - expect: The page should be redirected to the categories list

### 3. Micropost CRUD Tests

**Seed:** `tests/seed.spec.ts`

#### 3.1. should create a new micropost with category

**File:** `tests/microposts/should-create-new-micropost.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/categories/new and create a category named 'News'
    - expect: The category 'News' should be created successfully
  2. Navigate to http://localhost:3000/microposts/new
    - expect: The page should display the heading 'New micropost'
    - expect: The page should show a textbox for 'Content'
    - expect: The page should show a combobox for 'Category'
    - expect: The Category dropdown should include 'News'
    - expect: The page should show a 'Create Micropost' button
  3. Enter 'This is my first post' in the Content field
    - expect: The Content field should contain 'This is my first post'
  4. Select 'News' from the Category dropdown
    - expect: The Category should be set to 'News'
  5. Click the 'Create Micropost' button
    - expect: The page should display 'Micropost was successfully created.'
    - expect: The page should show the content 'This is my first post'
    - expect: The page should show the category 'News'

#### 3.2. should display micropost list

**File:** `tests/microposts/should-display-micropost-list.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/microposts
    - expect: The page should display the heading 'Microposts'
    - expect: The page should show a 'New micropost' link

#### 3.3. should edit an existing micropost

**File:** `tests/microposts/should-edit-existing-micropost.spec.ts`

**Steps:**
  1. Create a category 'Updates' and a micropost with content 'Original content'
    - expect: The micropost should be created successfully
  2. Click the 'Edit this micropost' link
    - expect: The page should display the heading 'Editing micropost'
    - expect: The Content field should contain 'Original content'
  3. Change the Content to 'Updated content'
    - expect: The Content field should contain 'Updated content'
  4. Click the 'Update Micropost' button
    - expect: The page should display 'Micropost was successfully updated.'
    - expect: The page should show the content 'Updated content'

#### 3.4. should delete a micropost

**File:** `tests/microposts/should-delete-micropost.spec.ts`

**Steps:**
  1. Create a category 'Temp' and a micropost with content 'To be deleted'
    - expect: The micropost should be created successfully
  2. Click the 'Destroy this micropost' button and confirm
    - expect: The page should display 'Micropost was successfully destroyed.'
    - expect: The page should be redirected to the microposts list
