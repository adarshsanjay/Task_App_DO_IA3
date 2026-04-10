provider "azurerm" {
  features {}
}

resource "azurerm_resource_group" "rg" {
  name     = "task-manager-rg"
  location = "East US"
}